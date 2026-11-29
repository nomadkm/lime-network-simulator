// Settings (saved in localStorage) and the app version
let APP_VERSION = "dev";
const S = { lang: "auto", anim: 1, names: 1, ips: 1, speeds: 1, ports: 0 };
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
