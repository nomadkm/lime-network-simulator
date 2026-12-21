// Settings (saved in localStorage) and the app version
let APP_VERSION = "dev";
const S_DEFAULT = { lang: "auto", anim: 1, names: 1, ips: 1, speeds: 1, ports: 0, fx: window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1, trail: 1, rings: 1, grid: 1, snap: 0, accent: "lime", ui: 100, confirm: 1, tour: 0 };
const S = { ...S_DEFAULT };
let ACC = "#9be21f", ACC2 = "#c8f56a", ACCRGB = "155,226,31";
try {
  const raw = localStorage.getItem("settings");
  if (raw) Object.assign(S, JSON.parse(raw));
  else {
    const old = localStorage.getItem("lang");
    if (old) S.lang = old;
  }
} catch (e) {
}
function saveS() {
  try {
    localStorage.setItem("settings", JSON.stringify(S));
  } catch (e) {
  }
}
