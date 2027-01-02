// Actions triggered from the side panel and file operations

function setEth(v) {
  snap();
  const d = dv(sel.id);
  d.eth = +v;
  log(`${d.name}: Ethernet ${fmt(+v)} yapıldı.`, "wr");
  panel();
}
function setWs(v) {
  snap();
  const d = dv(sel.id);
  d.wstd = v;
  log(`${d.name}: Wi-Fi sürümü ${STD[v].n} yapıldı.`, "wr");
  panel();
}
function del() {
  if (!sel) return;
  snap();
  if (sel.k == "d") {
    const d = dv(sel.id);
    links = links.filter((l) => l.a != d.id && l.b != d.id);
    devs = devs.filter((x) => x != d);
    log(d.name + " silindi.", "wr");
  } else {
    links = links.filter((l) => l.id != sel.id);
    log("Kablo silindi.", "wr");
  }
  sel = null;
  panel();
}
function plug() {
  snap();
  const l = lk(sel.id);
  l.plugged = !l.plugged;
  log(`Kablo ${l.plugged ? "takıldı" : "çıkarıldı"}: ${dv(l.a).name}–${dv(l.b).name}`, "wr");
  panel();
}
function setCh(v) {
  snap();
  const d = dv(sel.id);
  d.ch = +v;
  log(`${d.name}: kanal ${v} seçildi.` + (conf(d) ? " ⚠ Çakışma var." : ""), conf(d) ? "er" : "wr");
  panel();
}
function wfx(v) {
  snap();
  const d = dv(sel.id);
  d.wifi = v ? 1 : 0;
  log(`${d.name}: Wi-Fi ${v ? "açıldı" : "kapatıldı"}.`, "wr");
  panel();
}
function setStd(v) {
  snap();
  const d = dv(sel.id);
  d.std = v;
  log(`${d.name}: ${STD[v].n} seçildi (menzil ${STD[v].r}px).`, "wr");
  panel();
}
function bot(v) {
  snap();
  const d = dv(sel.id);
  d.bot = v;
  log(`${d.name} ${v ? "botnet ile enfekte edildi (sunuculara DDoS gönderecek)." : "temizlendi."}`, v ? "er" : "ok");
  panel();
}
function rip() {
  snap();
  const d = dv(sel.id), o = d.ip;
  d.ip = newIP();
  d.blk = 0;
  d.hits = 0;
  d.fh = 0;
  log(`IP sıfırlandı: ${o} → ${d.ip}`, "ok");
  panel();
}
function saveTopo() {
  const b = new Blob([JSON.stringify({ app: "lime", v: 2, devs, links, nid })], { type: "application/json" }), a = document.createElement("a");
  a.href = URL.createObjectURL(b);
  a.download = "topoloji.lime.json";
  a.click();
  log("Topoloji kaydedildi (topoloji.lime.json).", "ok");
}
function openTopo(f) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const o = JSON.parse(r.result), dd = o.devs.filter((d) => DEV[d.type]), ll = o.links.filter((l) => dd.some((d) => d.id == l.a) && dd.some((d) => d.id == l.b));
      snap();
      devs = dd;
      links = ll;
      nid = Math.max(o.nid || 0, ...dd.map((d) => d.id), ...ll.map((l) => l.id)) + 1;
      pk = [];
      sel = null;
      bad = {};
      normPorts();
      log("Topoloji açıldı: " + f.name, "ok");
      panel();
    } catch (e) {
      log("✘ Geçersiz topoloji dosyası.", "er");
    }
  };
  r.readAsText(f);
}
function setStp(v) {
  const d = dv(sel.id);
  snap();
  d.stp = v ? 1 : 0;
  log(`${d.name}: STP ${v ? "açıldı" : "kapatıldı"}.`, "wr");
  panel();
}
function setIp(v) {
  const d = dv(sel.id);
  if (!okIp(v)) {
    log(L("✘ Geçersiz IP adresi.", "✘ Invalid IP address."), "er");
    return panel();
  }
  snap();
  d.ip = v;
  panel();
}
function setPl(v) {
  snap();
  dv(sel.id).pl = +v;
  panel();
}
function setGw(v) {
  const d = dv(sel.id);
  if (v && !okIp(v)) {
    log(L("✘ Geçersiz ağ geçidi.", "✘ Invalid gateway."), "er");
    return panel();
  }
  snap();
  d.gw = v;
  panel();
}
function setDh(v) {
  const d = dv(sel.id);
  snap();
  d.dhcp = v ? 1 : 0;
  d.lease = void 0;
  dhcpSync();
  panel();
}
function setDs(v) {
  const d = dv(sel.id);
  snap();
  d.dhsrv = v ? 1 : 0;
  log(L(`${d.name}: DHCP sunucusu ${v ? "açıldı" : "kapatıldı"}.`, `${d.name}: DHCP server ${v ? "enabled" : "disabled"}.`), "wr");
  dhcpSync();
  panel();
}
function setDai(v) {
  const d = dv(sel.id);
  snap();
  d.dai = v ? 1 : 0;
  log(L(`${d.name}: ARP koruması (DAI) ${v ? "açıldı" : "kapatıldı"}.`, `${d.name}: ARP protection (DAI) ${v ? "enabled" : "disabled"}.`), "wr");
  panel();
}
function setAtk(v) {
  const d = dv(sel.id);
  snap();
  d.atk = v;
  d.bot = v == "ddos" ? 1 : 0;
  d.blk = 0;
  d.hits = 0;
  d.fh = 0;
  d.daiHit = 0;
  log(v ? L(`${d.name} saldırgan yapıldı: ${v}.`, `${d.name} is now an attacker: ${v}.`) : L(`${d.name} saldırıyı bıraktı.`, `${d.name} stopped attacking.`), v ? "er" : "ok");
  panel();
}
function ct(k) {
  const l = lk(sel.id);
  if (l.cable == k) return;
  const np = {};
  if (k != "wifi") {
    const kd = k == "fiber" ? "f" : "e", bak = links;
    links = links.filter((x) => x != l);
    for (const [id, key] of [[l.a, "pa"], [l.b, "pb"]]) {
      const X = dv(id), n = portCnt(X)[kd == "e" ? 0 : 1];
      if (n > 0) {
        const q = freeP(X, kd);
        if (!q) {
          links = bak;
          log(L(`✘ ${X.name}: boş ${kd == "f" ? "fiber (" + fName(X) + ")" : "bakır (Eth)"} port yok; tür değiştirilemedi.`, `✘ ${X.name}: no free ${kd == "f" ? "fiber (" + fName(X) + ")" : "copper (Eth)"} port; type not changed.`), "er");
          return;
        }
        np[key] = q;
      }
    }
    links = bak;
  }
  snap();
  l.cable = k;
  l.cat = k == "fiber" ? "sm" : "5e";
  delete l.pa;
  delete l.pb;
  delete l.noport;
  Object.assign(l, np);
  panel();
}
function setCat(v) {
  snap();
  lk(sel.id).cat = v;
  panel();
}

function setName(v) {
  const d = dv(sel.id);
  v = v.trim().slice(0, 24);
  if (!v) return panel();
  snap();
  d.name = v;
  log(L(`Cihaz yeniden adlandırıldı: ${v}`, `Device renamed: ${v}`), "wr");
  panel();
}
function setPorts(i, v) {
  const d = dv(sel.id), n = +v, k = i ? "f" : "e", u = Math.max(0, ...usedP(d, k));
  const what = i ? fName(d) : "Ethernet";
  if (u > n) {
    log(L(`✘ ${d.name}: ${u}. ${what} portu kullanımda, ${n} porta düşürülemez.`, `✘ ${d.name}: ${what} port ${u} is in use; cannot shrink to ${n} ports.`), "er");
    return panel();
  }
  snap();
  d[i ? "nf" : "ne"] = n;
  log(L(`${d.name}: ${n} ${what} portu.`, `${d.name}: ${n} ${what} ports.`), "wr");
  panel();
}
function exportPng() {
  const o = document.createElement("canvas");
  o.width = cv.width;
  o.height = cv.height;
  const c = o.getContext("2d");
  c.fillStyle = "#12161c";
  c.fillRect(0, 0, o.width, o.height);
  c.drawImage(cv, 0, 0);
  o.toBlob((b) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = "topology.png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2e3);
    log(L("Görüntü kaydedildi (topology.png).", "Image saved (topology.png)."), "ok");
  });
}
function setS(k, v) {
  S[k] = k == "lang" || k == "accent" ? v : +v;
  saveS();
  applySettings();
  if (k == "lang") {
    location.reload();
    return;
  }
  tab("cfg");
}
function resetS() {
  const keep = S.tour;
  Object.assign(S, S_DEFAULT, { tour: keep });
  saveS();
  location.reload();
}
const ACCENTS = { lime: ["#9be21f", "#c8f56a", "155,226,31"], cyan: ["#22d3ee", "#8cf0ff", "34,211,238"], violet: ["#a78bfa", "#cdbcff", "167,139,250"], orange: ["#fb923c", "#ffc08a", "251,146,60"] };
function applySettings() {
  const a = ACCENTS[S.accent] || ACCENTS.lime;
  ACC = a[0];
  ACC2 = a[1];
  ACCRGB = a[2];
  document.documentElement.style.setProperty("--l", ACC);
  document.body.classList.toggle("nofx", !S.fx);
  if (window.lime && lime.setZoom) lime.setZoom(S.ui / 100);
}
function updMsg(s) {
  if (s.status == "latest") return L("Güncelsiniz.", "You are up to date.");
  if (s.status == "available") return L(`Yeni sürüm ${s.version} bulundu, indiriliyor...`, `New version ${s.version} found, downloading...`);
  if (s.status == "downloading") return L(`İndiriliyor %${Math.round(s.percent)}`, `Downloading ${Math.round(s.percent)}%`);
  if (s.status == "downloaded") return L(`Sürüm ${s.version} indirildi; yeniden başlatınca kurulur.`, `Version ${s.version} downloaded; it installs on restart.`);
  if (s.status == "unavailable") return L("Bu sürümde otomatik güncelleme yok (taşınabilir veya geliştirme).", "Automatic updates are not available in this build (portable or development).");
  return L("Denetlenemedi: ", "Could not check: ") + (s.message || "");
}
function checkUpd() {
  const el = $("updst");
  if (!window.lime) {
    el.textContent = updMsg({ status: "unavailable" });
    return;
  }
  el.textContent = L("Denetleniyor...", "Checking...");
  lime.checkUpdate().then((s) => {
    const e = $("updst");
    if (e) e.textContent = updMsg(s);
  });
}
function cfgHtml() {
  const st = 'style="background:#232c38;color:#fff;border:1px solid #2a3340;border-radius:6px;padding:5px"';
  const sel2 = (k, o) => `<select ${st} onchange="setS('${k}',this.value)">${o.map(([v, n]) => `<option value="${v}" ${String(S[k]) == String(v) ? "selected" : ""}>${n}</option>`).join("")}</select>`;
  const cb = (k, t) => `<label><input type="checkbox" ${S[k] ? "checked" : ""} onchange="setS('${k}',this.checked?1:0)"> ${t}</label><br>`;
  return `<h4>${L("Dil", "Language")}</h4>${sel2("lang", [["auto", L("Otomatik (sistem dili)", "Automatic (system language)")], ["tr", "Türkçe"], ["en", "English"]])}
<h4>${L("Görünüm", "Appearance")}</h4>${L("Vurgu rengi", "Accent color")}: ${sel2("accent", [["lime", L("Limon", "Lime")], ["cyan", L("Camgöbeği", "Cyan")], ["violet", L("Mor", "Violet")], ["orange", L("Turuncu", "Orange")]])}<br><br>${L("Arayüz boyutu", "Interface size")}: ${sel2("ui", [[90, "90%"], [100, "100%"], [110, "110%"], [125, "125%"]])}<br><br>${cb("grid", L("Izgarayı göster", "Show the grid"))}${cb("snap", L("Cihazları ızgaraya yakala (25 px)", "Snap devices to the grid (25 px)"))}${cb("rings", L("Wi-Fi menzil çemberleri", "Wi-Fi range circles"))}
<h4>${L("Animasyonlar", "Animations")}</h4>${cb("fx", L("Animasyonları aç (açılış, halka ve parlama efektleri)", "Enable animations (pop-in, ripples, glows)"))}${cb("trail", L("Paket izi", "Packet trail"))}${L("Paket animasyon hızı", "Packet animation speed")}: ${sel2("anim", [[0.5, "0.5×"], [1, "1×"], [2, "2×"], [4, "4×"]])}
<h4>${L("Etiketler", "Labels")}</h4>${cb("names", L("Cihaz adları", "Device names"))}${cb("ips", L("IP adresleri", "IP addresses"))}${cb("speeds", L("Kablo hızları", "Cable speeds"))}${cb("ports", L("Port etiketleri", "Port labels"))}
<h4>${L("Davranış", "Behavior")}</h4>${cb("confirm", L("Her şeyi silmeden veya örnek yüklemeden önce onay iste", "Ask before deleting everything or loading a sample"))}<br><button onclick="$('md').style.display='none';startTour()">${L("Tanıtım turunu yeniden göster", "Show the intro tour again")}</button> <button onclick="resetS()">${L("Ayarları sıfırla", "Reset settings")}</button>
<h4>${L("Güncelleme", "Updates")}</h4>${L("Sürüm", "Version")}: <b>${APP_VERSION}</b><br><br><button onclick="checkUpd()">${L("Güncellemeleri denetle", "Check for updates")}</button> <span id="updst" style="margin-left:8px"></span>`;
}
function smpHtml() {
  return `<p>${L("Hazır bir topoloji yükleyin. Mevcut topolojinin yerine geçer (geri alınabilir).", "Load a ready-made topology. It replaces the current one (undoable).")}</p>` + SAMPLES.map((x) => `<h4>${x.n[lang == "en" ? 1 : 0]}</h4>${x.d[lang == "en" ? 1 : 0]}<br><button onclick="loadSample('${x.id}')">${L("Yükle", "Load")}</button>`).join("");
}
