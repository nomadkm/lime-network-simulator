// Startup

// Uyarı: src klasöründeki dosyalardan biri eksik veya eski sürümse kırmızı bir şerit gösterilir.
const missing = ["exportPng", "cfgHtml", "smpHtml", "launch", "setName", "PT", "addLink", "loadSample"].filter((n) => typeof window[n] !== "function");
if (missing.length) {
  const bar = document.createElement("div");
  bar.style.cssText = "position:fixed;left:0;right:0;top:0;z-index:99;background:#b71c1c;color:#fff;padding:8px 12px;font:13px Segoe UI,sans-serif";
  bar.textContent = "⚠ Eksik veya eski dosya / Missing or outdated file: " + missing.join(", ") + " — src klasöründeki TÜM dosyaları güncelleyin / update ALL files in the src folder.";
  document.body.prepend(bar);
}
if (window.lime) {
  lime.version().then((v) => {
    APP_VERSION = v;
  });
  lime.onUpdate((s) => {
    const el = $("updst");
    if (el) el.textContent = updMsg(s);
  });
}
applySettings();
pal();
panel();
requestAnimationFrame(step);
trDom();
setTimeout(() => {
  $("load").style.opacity = 0;
  setTimeout(() => $("load").remove(), 500);
}, 2200);
setTimeout(() => {
  if (!S.tour) startTour();
}, 2900);
