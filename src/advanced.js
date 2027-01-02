// Firewall rules, multi-selection with copy/paste, whole-topology PNG export
const FW_PROTOS = ["ANY", "ICMP", "ARP", "TCP", "UDP", "HTTP", "DNS", "DHCP", "SCAN", "SSH-BRUTE", "ARP-SPOOF", "DDoS"];
const okNet = (v) => {
  const [ip, pl, more] = v.split("/");
  return !more && okIp(ip) && (pl === undefined || /^\d{1,2}$/.test(pl) && +pl <= 32);
};
const inNet = (ip, rule) => {
  if (!rule) return true;
  if (!ip) return false;
  const [base, pl] = rule.split("/");
  const n = pl === undefined ? 32 : +pl;
  return n == 0 || netOf(ip, n) == netOf(base, n);
};
function fwCheck(fw, proto, src, dst) {
  const rules = fw.rules || [];
  const i = rules.findIndex((r) => (r.proto == "ANY" || r.proto == proto) && inNet(src, r.src) && inNet(dst, r.dst));
  return { allow: i < 0 ? fw.def != "deny" : rules[i].act == "allow", i };
}
const baseHook = hook;
hook = function(p, b) {
  // stateful: replies to allowed requests pass; the firewall filters only traffic it forwards
  if (b.type == "firewall" && !p.rep && p.i < p.l.length - 1) {
    const s = dv(p.p[0]), t = dv(p.p[p.p.length - 1]), res = fwCheck(b, p.proto, s.ip, t.ip);
    if (!res.allow) {
      const why = res.i < 0 ? L("varsayılan politika", "default policy") : L("kural " + (res.i + 1), "rule " + (res.i + 1));
      log(L(`${b.name}: ${p.proto} ${s.ip || s.name} → ${t.ip || t.name} engellendi (${why}).`, `${b.name}: blocked ${p.proto} ${s.ip || s.name} → ${t.ip || t.name} (${why}).`), "er");
      return 1;
    }
  }
  return baseHook(p, b);
};
function fwPanel(d) {
  const acts = [["allow", L("İzin ver", "Allow")], ["deny", L("Engelle", "Deny")]];
  const rows = (d.rules || []).map((r, i) => `<div style="margin:4px 0;border-bottom:1px solid #2a3340;padding-bottom:4px"><b>${i + 1}.</b> <select ${INP} onchange="fwSet(${i},'act',this.value)">${opts(acts, r.act)}</select> <select ${INP} onchange="fwSet(${i},'proto',this.value)">${opts(FW_PROTOS.map((x) => [x, x]), r.proto)}</select> <button onclick="fwMove(${i})">↑</button> <button onclick="fwDel(${i})">${ico("trash")}</button><br>${L("Kaynak", "Source")} <input ${INP} size="17" placeholder="${L("hepsi", "any")}" value="${esc(r.src)}" onchange="fwSet(${i},'src',this.value)"><br>${L("Hedef", "Destination")} <input ${INP} size="17" placeholder="${L("hepsi", "any")}" value="${esc(r.dst)}" onchange="fwSet(${i},'dst',this.value)"></div>`).join("");
  return `<div class="bx">${ico("firewall")} <b>${L("Firewall kuralları", "Firewall rules")}</b><br><small>${L("Yukarıdan aşağıya ilk eşleşen kural uygulanır. Adres: 192.168.1.5 veya 192.168.10.0/24. Yanıtlar geçer.", "The first matching rule from the top wins. Address: 192.168.1.5 or 192.168.10.0/24. Replies pass.")}</small>${rows}<br><button onclick="fwAdd()">+ ${L("Kural ekle", "Add rule")}</button><br>${L("Varsayılan", "Default")}: <select ${INP} onchange="fwDef(this.value)">${opts(acts, d.def || "allow")}</select></div>`;
}
function fwChange(fn) {
  const d = dv(sel.id);
  snap();
  d.rules = (d.rules || []).map((r) => ({ ...r }));
  fn(d);
  panel();
}
const fwAdd = () => fwChange((d) => d.rules.push({ act: "deny", proto: "ANY", src: "", dst: "" }));
const fwDel = (i) => fwChange((d) => d.rules.splice(i, 1));
const fwMove = (i) => i && fwChange((d) => d.rules.splice(i - 1, 2, d.rules[i], d.rules[i - 1]));
const fwDef = (v) => fwChange((d) => d.def = v);
function fwSet(i, k, v) {
  v = v.trim();
  if ((k == "src" || k == "dst") && v && !okNet(v)) {
    log(L("✘ Geçersiz adres. Örnek: 192.168.1.5 veya 192.168.10.0/24", "✘ Invalid address. Example: 192.168.1.5 or 192.168.10.0/24"), "er");
    return panel();
  }
  fwChange((d) => d.rules[i][k] = v);
}
const baseNET = NET;
NET = (d) => d.type == "firewall" ? fwPanel(d) : baseNET(d);

// ---- multi-selection
const multi = new Set();
let box = null, group = null, clip = null;
const picked = () => devs.filter((d) => multi.has(d.id));
function clearMulti() {
  multi.clear();
  box = group = null;
}
const basePanel0 = panel0;
panel0 = function() {
  for (const id of multi) if (!dv(id)) multi.delete(id);
  if (multi.size < 2) return basePanel0();
  $("side").innerHTML = `<h3>${multi.size} ${L("cihaz seçili", "devices selected")}</h3><div class="r">${picked().map((d) => esc(d.name)).join(", ")}</div><button onclick="copySel()">${L("Kopyala", "Copy")} (Ctrl+C)</button> <button onclick="dupSel()">${L("Çoğalt", "Duplicate")} (Ctrl+D)</button> <button onclick="delSel()">${ico("trash")} ${L("Sil", "Delete")} (Del)</button>`;
};
function copySel() {
  const list = multi.size ? picked() : sel && sel.k == "d" ? [dv(sel.id)] : [];
  if (!list.length) return;
  const ids = new Set(list.map((d) => d.id));
  clip = JSON.parse(JSON.stringify({ d: list, l: links.filter((l) => ids.has(l.a) && ids.has(l.b)) }));
  log(L(`${list.length} cihaz kopyalandı.`, `${list.length} device(s) copied.`), "ok");
}
function pasteSel() {
  if (!clip) return;
  snap();
  const map = {};
  multi.clear();
  for (const src of clip.d) {
    const d = { ...JSON.parse(JSON.stringify(src)), id: nid++, born: performance.now(), x: src.x + 40, y: src.y + 40, name: name(src.type) };
    if (d.ip) d.ip = newIP();
    for (const k of ["blk", "hits", "load", "down", "lease", "leaseNet", "site", "owned", "mitm", "exposed", "storm"]) delete d[k];
    map[src.id] = d.id;
    devs.push(d);
    multi.add(d.id);
  }
  for (const l of clip.l) links.push({ ...l, id: nid++, a: map[l.a], b: map[l.b] });
  // paste again lands further down-right
  for (const d of clip.d) {
    d.x += 40;
    d.y += 40;
  }
  sel = multi.size == 1 ? { k: "d", id: [...multi][0] } : null;
  panel();
}
function dupSel() {
  const keep = clip;
  copySel();
  pasteSel();
  clip = keep;
}
function delSel() {
  if (!multi.size) return;
  snap();
  links = links.filter((l) => !multi.has(l.a) && !multi.has(l.b));
  devs = devs.filter((d) => !multi.has(d.id));
  log(L(`${multi.size} cihaz silindi.`, `${multi.size} device(s) deleted.`), "wr");
  clearMulti();
  sel = null;
  panel();
}
const baseDown = cv.onmousedown, baseMove = cv.onmousemove;
cv.onmousedown = (e) => {
  const busy = tool != "sel" || $("ping").classList.contains("on") || pingSrc !== null;
  if (e.button == 0 && !busy) {
    const p = W(e), d = hitD(p);
    if (e.shiftKey) {
      if (d) {
        if (!multi.size && sel && sel.k == "d") multi.add(sel.id);
        multi.has(d.id) ? multi.delete(d.id) : multi.add(d.id);
        sel = multi.size == 1 ? { k: "d", id: [...multi][0] } : null;
        panel();
      } else box = { a: p, b: p };
      return;
    }
    if (d && multi.size > 1 && multi.has(d.id)) {
      group = { from: p, at: picked().map((x) => [x, x.x, x.y]), moved: false };
      return;
    }
    if (multi.size) {
      clearMulti();
      panel();
    }
  }
  baseDown(e);
};
cv.onmousemove = (e) => {
  if (box) {
    box.b = W(e);
    return;
  }
  if (group) {
    const p = W(e);
    if (!group.moved) {
      if (Math.hypot(p.x - group.from.x, p.y - group.from.y) < 4) return;
      snap();
      group.moved = true;
    }
    for (const [d, x, y] of group.at) {
      d.x = sn(x + p.x - group.from.x);
      d.y = sn(y + p.y - group.from.y);
    }
    return;
  }
  baseMove(e);
};
addEventListener("mouseup", () => {
  if (box) {
    const [x1, x2] = [box.a.x, box.b.x].sort((a, b) => a - b), [y1, y2] = [box.a.y, box.b.y].sort((a, b) => a - b);
    for (const d of devs) if (d.x >= x1 && d.x <= x2 && d.y >= y1 && d.y <= y2) multi.add(d.id);
    box = null;
    sel = multi.size == 1 ? { k: "d", id: [...multi][0] } : null;
    panel();
  }
  group = null;
});
addEventListener("keydown", (e) => {
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || document.getElementById("tour") || $("md").style.display == "flex") return;
  const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey;
  let run = null;
  if (c && k == "a") run = () => {
    devs.forEach((d) => multi.add(d.id));
    sel = null;
    panel();
  };
  else if (c && k == "c") run = copySel;
  else if (c && k == "v") run = pasteSel;
  else if (c && k == "d") run = dupSel;
  else if (e.key == "Delete" && multi.size > 1) run = delSel;
  else if (e.key == "Escape" && multi.size) {
    clearMulti();
    panel();
  }
  if (run) {
    e.preventDefault();
    e.stopImmediatePropagation();
    run();
  }
}, true);
const baseDraw = draw;
let exporting = null;
draw = function(n) {
  baseDraw(n);
  if (exporting) return;
  cx.lineWidth = 2;
  cx.strokeStyle = "#fff";
  cx.setLineDash([5, 4]);
  for (const d of picked()) {
    cx.beginPath();
    cx.roundRect(d.x - 40, d.y - 34, 80, 68, 13);
    cx.stroke();
  }
  if (box) {
    cx.fillStyle = `rgba(${ACCRGB},.12)`;
    cx.fillRect(box.a.x, box.a.y, box.b.x - box.a.x, box.b.y - box.a.y);
    cx.strokeStyle = ACC;
    cx.strokeRect(box.a.x, box.a.y, box.b.x - box.a.x, box.b.y - box.a.y);
  }
  cx.setLineDash([]);
};

// ---- PNG of the whole topology (not only the visible area)
exportPng = function() {
  if (!devs.length) return log(L("Kaydedilecek cihaz yok.", "There is nothing to export."), "wr");
  const xs = devs.map((d) => d.x), ys = devs.map((d) => d.y);
  const x0 = Math.min(...xs) - 90, y0 = Math.min(...ys) - 80, w = Math.max(...xs) + 90 - x0, h = Math.max(...ys) + 110 - y0;
  const z = Math.min(2, 6e3 / w, 6e3 / h), keep = { view, sel };
  exporting = { w: Math.ceil(w * z), h: Math.ceil(h * z) };
  view = { x: -x0 * z, y: -y0 * z, z };
  sel = null;
  const o = document.createElement("canvas");
  o.width = exporting.w;
  o.height = exporting.h;
  try {
    draw(performance.now());
    const c = o.getContext("2d");
    c.fillStyle = "#12161c";
    c.fillRect(0, 0, o.width, o.height);
    c.drawImage(cv, 0, 0);
  } finally {
    exporting = null;
    view = keep.view;
    sel = keep.sel;
  }
  o.toBlob((b) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = "topology.png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2e3);
    log(L("Topolojinin tamamı kaydedildi (topology.png).", "The whole topology was saved (topology.png)."), "ok");
  });
};
$("png").onclick = () => exportPng();
