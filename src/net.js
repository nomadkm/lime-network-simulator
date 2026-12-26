// VLANs, router interfaces and L2/L3 path finding
const VLANS = [1, 10, 20, 30, 40, 50];
const EU = ["pc", "laptop", "phone", "iot", "printer", "camera", "nas"];
const portOf = (d, l) => l.a == d.id ? l.pa : l.pb;
const vmode = (d, l) => d.pv && d.pv[portOf(d, l)] || 1; // VLAN number or "T" (trunk)
const mainIf = (d) => ({ ip: d.ip, pl: d.pl || 24, cfg: 0, key: "" });
function ifAt(d, port, v) {
  const key = port ? v ? port + "." + v : port : "", c = d.ifs && d.ifs[key];
  return c ? { ip: c.ip, pl: c.pl || 24, cfg: 1, key } : v ? null : mainIf(d);
}
// mode 0: real path, 1: any cable (debug), 2: valid cables but ignore VLANs (debug)
function route(s, t, mode) {
  const start = { n: s, v: 0, w: 0, prev: null }, q = [start], seen = new Set([s + "|0|"]);
  while (q.length) {
    const u = q.shift(), U = dv(u.n);
    if (u.n == t && (mode || U.type == "router" || !u.v)) return buildPath(u);
    if (u.n == t) continue;
    for (const l of links) {
      if (mode != 1 && (!l.plugged || !chk(l)[0] || l.stpBlk)) continue;
      const vid = l.a == u.n ? l.b : l.b == u.n ? l.a : null;
      if (vid === null) continue;
      const V = dv(vid);
      let outs = [{ v: u.v, out: null }];
      if (!mode) {
        if (U.type == "switch") {
          const m = vmode(U, l);
          if (m == "T") outs = [{ v: u.w == 1 ? 0 : u.w, out: null }];
          else if (m != u.w) continue;
          else outs = [{ v: 0, out: null }];
        } else if (U.type == "router") {
          const port = portOf(U, l), base = ifAt(U, port, 0);
          outs = [{ v: 0, out: base }];
          for (const k in U.ifs || {}) {
            const [p, v] = k.split(".");
            if (p == port && v) outs.push({ v: +v, out: ifAt(U, port, +v) });
          }
        }
      } else if (U.type == "router") outs = [{ v: 0, out: mainIf(U) }];
      for (const o of outs) {
        const next = { n: vid, v: o.v, w: 0, prev: u, l: l.id, out: o.out };
        if (!mode) {
          if (V.type == "switch") {
            const m = vmode(V, l);
            if (o.v && m != "T" && m != o.v) continue;
            next.w = o.v || (m == "T" ? 1 : m);
          } else if (V.type == "router") {
            next.in = ifAt(V, portOf(V, l), o.v);
            if (!next.in) continue;
          }
        } else if (V.type == "router") next.in = mainIf(V);
        const key = vid + "|" + (V.type == "switch" ? next.w : next.v) + "|" + (next.in ? next.in.key : "");
        if (seen.has(key)) continue;
        seen.add(key);
        q.push(next);
      }
    }
  }
  return null;
}
function buildPath(end) {
  const chain = [];
  for (let c = end; c; c = c.prev) chain.unshift(c);
  const hops = [];
  chain.forEach((c, i) => {
    if (dv(c.n).type == "router") hops.push({ i, id: c.n, in: c.in, out: chain[i + 1] && chain[i + 1].out });
  });
  return { p: chain.map((c) => c.n), ls: chain.slice(1).map((c) => c.l), hops };
}
function ipCheck(A, B, r) {
  const hops = r.hops || [], mid = hops.filter((h) => h.i > 0 && h.i < r.p.length - 1);
  const end = (X, h) => X.type == "router" && h ? { ...X, ip: h.ip, pl: h.pl } : X;
  const a = end(A, hops[0] && hops[0].i == 0 && hops[0].out), b = end(B, hops.length && hops[hops.length - 1].i == r.p.length - 1 && hops[hops.length - 1].in);
  if (!a.ip || !b.ip) return "";
  const du = [[A, a], [B, b]].map(([X, x]) => devs.find((d) => d != X && d.ip == x.ip)).find(Boolean);
  if (du) return L(`IP çakışması: ${du.ip} birden fazla cihazda kullanılıyor.`, `IP conflict: ${du.ip} is used by more than one device.`);
  for (const X of [a, b]) if (X.ip.startsWith("169.254.")) return L(`${X.name} DHCP’den IP alamadı (APIPA ${X.ip}).`, `${X.name} could not get an IP from DHCP (APIPA ${X.ip}).`);
  const ra = netOf(a.ip, a.pl) != netOf(b.ip, a.pl), rb = netOf(b.ip, b.pl) != netOf(a.ip, b.pl);
  if (!ra && !rb) {
    const x = mid.find((h) => h.in && h.out && h.in.cfg && h.out.cfg);
    return x ? L(`${a.name} ve ${b.name} aynı alt ağda ama arada ${dv(x.id).name} iki farklı arayüzle yönlendiriyor. Her VLAN/arayüz ayrı alt ağ olmalı.`, `${a.name} and ${b.name} are in the same subnet, but ${dv(x.id).name} sits between them on two interfaces. Each VLAN/interface needs its own subnet.`) : "";
  }
  const info = L(`Farklı alt ağlar: ${a.name} ${a.ip}/${a.pl || 24}, ${b.name} ${b.ip}/${b.pl || 24}.`, `Different subnets: ${a.name} ${a.ip}/${a.pl || 24}, ${b.name} ${b.ip}/${b.pl || 24}.`);
  for (const [X, rem, f] of [[a, ra, mid[0] && mid[0].in], [b, rb, mid.length && mid[mid.length - 1].out]]) {
    if (!rem || X.type == "router") continue;
    if (!X.gw) return info + " " + L(`${X.name} için ağ geçidi (gateway) tanımlı değil.`, `${X.name} has no default gateway.`);
    if (!f) return info + " " + L("Yolda router yok; paket ağ geçidine ulaşamıyor.", "There is no router on the path; the packet cannot reach the gateway.");
    if (f.ip != X.gw) return info + " " + L(`${X.name}: ağ geçidi ${X.gw}, ama bağlı router arayüzü ${f.ip}.`, `${X.name}: gateway is ${X.gw}, but the connected router interface is ${f.ip}.`);
    if (f.cfg && netOf(X.ip, f.pl) != netOf(f.ip, f.pl)) return info + " " + L(`${X.name} ile ağ geçidi ${f.ip}/${f.pl} aynı alt ağda değil.`, `${X.name} and gateway ${f.ip}/${f.pl} are not in the same subnet.`);
  }
  return "";
}
function dhcpSync() {
  for (const c of devs) {
    if (!c.dhcp) continue;
    const sv = devs.filter((d) => d.dhsrv && d != c).map((d) => ({ d, r: route(c.id, d.id, 0) })).find((x) => x.r && x.r.p.slice(1, -1).every((id) => dv(id).type != "router"));
    if (sv) {
      const S2 = sv.d, h = S2.type == "router" ? sv.r.hops[sv.r.hops.length - 1].in : S2, pre = h.ip.split(".").slice(0, 3).join(".");
      if (c.lease != S2.id || c.leaseNet != pre) {
        let ip;
        do ip = pre + "." + (100 + Math.floor(Math.random() * 100));
        while (devs.some((d) => d.ip == ip));
        Object.assign(c, { ip, pl: h.pl || 24, gw: S2.type == "router" ? h.ip : "", lease: S2.id, leaseNet: pre });
        log(L(`DHCP: ${S2.name}, ${c.name} cihazına ${ip}/${c.pl} adresini verdi.`, `DHCP: ${S2.name} leased ${ip}/${c.pl} to ${c.name}.`), "ok");
        if (sel) panel();
      }
    } else if (c.lease !== 0) {
      const oct = () => 1 + Math.floor(Math.random() * 254);
      Object.assign(c, { lease: 0, leaseNet: "", ip: "169.254." + oct() + "." + oct(), pl: 16, gw: "" });
      log(L(`DHCP sunucusu bulunamadı: ${c.name} APIPA adresi aldı (${c.ip}).`, `No DHCP server found: ${c.name} got an APIPA address (${c.ip}).`), "er");
      if (sel) panel();
    }
  }
}
// ---- side panel
const INP = 'style="background:#232c38;color:#fff;border:1px solid #2a3340;border-radius:6px;padding:3px"';
const opts = (list, val) => list.map(([v, n]) => `<option value="${v}" ${String(val) == String(v) ? "selected" : ""}>${n}</option>`).join("");
function NET(d) {
  const ls = links.filter((l) => l.cable != "wifi" && (l.a == d.id || l.b == d.id) && portOf(d, l));
  const other = (l) => dv(l.a == d.id ? l.b : l.a).name;
  if (d.type == "switch") {
    if (!ls.length) return "";
    return `<div class="bx">${ico("layers")} <b>${L("VLAN ayarları", "VLAN settings")}</b><br>` + ls.map((l) => `${pLbl(portOf(d, l))} → ${esc(other(l))}: <select ${INP} onchange="setVlan('${portOf(d, l)}',this.value)">${opts([...VLANS.map((v) => [v, "VLAN " + v]), ["T", "Trunk"]], vmode(d, l))}</select>`).join("<br>") + "</div>";
  }
  if (d.type != "router" || !ls.length) return "";
  const row = (key, label) => {
    const c = d.ifs && d.ifs[key];
    return `${label}<br><input ${INP} size="13" placeholder="${d.ip}" value="${c ? esc(c.ip) : ""}" onchange="setIf('${key}',this.value)"> /<select ${INP} onchange="setIfPl('${key}',this.value)">${opts([16, 24, 25, 26, 28, 30].map((p) => [p, p]), c && c.pl || 24)}</select><br>`;
  };
  return `<div class="bx">${ico("router")} <b>${L("Arayüzler", "Interfaces")}</b><br><small>${L("Boş bırakılan port router’ın ana IP’sini kullanır.", "An empty port uses the router’s main IP.")}</small><br>` + ls.map((l) => {
    const p = portOf(d, l), subs = Object.keys(d.ifs || {}).filter((k) => k.startsWith(p + "."));
    return row(p, `<b>${pLbl(p)}</b> → ${esc(other(l))}`) + subs.map((k) => row(k, `${pLbl(p)}.${k.split(".")[1]} (VLAN ${k.split(".")[1]})`)).join("") + `<select ${INP} onchange="addSub('${p}',this.value)"><option value="">+ ${L("VLAN alt arayüzü", "VLAN sub-interface")}</option>${VLANS.slice(1).map((v) => `<option value="${v}">VLAN ${v}</option>`).join("")}</select>`;
  }).join("<br>") + "</div>";
}
function setVlan(p, v) {
  const d = dv(sel.id);
  snap();
  d.pv = { ...d.pv, [p]: v == "T" ? "T" : +v };
  log(`${d.name} ${pLbl(p)}: ${v == "T" ? "Trunk" : "VLAN " + v}`, "wr");
  panel();
}
function setIf(key, ip) {
  const d = dv(sel.id);
  ip = ip.trim();
  if (ip && !okIp(ip)) {
    log(L("✘ Geçersiz IP adresi.", "✘ Invalid IP address."), "er");
    return panel();
  }
  snap();
  d.ifs = { ...d.ifs };
  if (ip) d.ifs[key] = { pl: 24, ...d.ifs[key], ip };
  else delete d.ifs[key];
  panel();
}
function setIfPl(key, pl) {
  const d = dv(sel.id);
  if (!d.ifs || !d.ifs[key]) return;
  snap();
  d.ifs = { ...d.ifs, [key]: { ...d.ifs[key], pl: +pl } };
  panel();
}
function addSub(p, v) {
  if (!v) return;
  const d = dv(sel.id);
  snap();
  d.ifs = { ...d.ifs, [p + "." + v]: { ip: `192.168.${v}.1`, pl: 24 } };
  panel();
}
function drawVlan(a, b, l) {
  if (l.cable == "wifi") return;
  for (const [d, o] of [[a, b], [b, a]]) {
    if (d.type != "switch") continue;
    const m = vmode(d, l);
    if (m == 1) continue;
    cx.font = "bold 10px Segoe UI";
    cx.fillStyle = m == "T" ? "#c792ea" : "#4dd0e1";
    cx.fillText(m == "T" ? "Trunk" : "V" + m, d.x + (o.x - d.x) * 0.32, d.y + (o.y - d.y) * 0.32 + 12);
  }
}
// ---- sample and task
SAMPLES.push({
  id: "vlan",
  n: ["VLAN Ofisi", "VLAN Office"],
  d: ["İki VLAN, bir switch ve trunk üzerinden VLAN’lar arası yönlendirme yapan router.", "Two VLANs, one switch and a router that routes between them over a trunk."],
  build() {
    const rt = mkd("router", 420, 140), sw = mkd("switch", 420, 300), pcs = [180, 320, 520, 660].map((x) => mkd("pc", x, 470));
    const up = mkl(rt, sw, "straight");
    sw.pv = { [up.pb]: "T" };
    rt.ifs = { [up.pa + ".10"]: { ip: "192.168.10.1", pl: 24 }, [up.pa + ".20"]: { ip: "192.168.20.1", pl: 24 } };
    pcs.forEach((pc, i) => {
      const v = i < 2 ? 10 : 20;
      pc.ip = `192.168.${v}.${11 + i}`;
      pc.gw = `192.168.${v}.1`;
      sw.pv[mkl(sw, pc, "straight").pa] = v;
    });
  }
});
TASKS.push({
  id: "vlan",
  n: ["VLAN’lar", "VLANs"],
  d: ["İki farklı VLAN’daki bilgisayarları trunk bağlantılı bir router üzerinden konuşturun.", "Make computers in two different VLANs talk through a router connected with a trunk."],
  c: () => {
    const p = devs.filter((d) => d.type == "pc" || d.type == "laptop");
    return p.some((a) => p.some((b) => {
      const r = a != b && route(a.id, b.id, 0);
      return r && r.hops.length && netOf(a.ip, a.pl) != netOf(b.ip, b.pl) && !ipCheck(a, b, r) && links.some((l) => dv(l.a).type == "switch" && vmode(dv(l.a), l) == "T" || dv(l.b).type == "switch" && vmode(dv(l.b), l) == "T");
    }));
  }
});
