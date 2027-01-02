// In-app update window with release notes rendered from Markdown
function mdHtml(md) {
  const inline = (s) => s.replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank">$1</a>');
  let out = "", list = false;
  const close = () => {
    if (list) out += "</ul>";
    list = false;
  };
  for (const raw of md.split(/\r?\n/)) {
    const line = esc(raw.trim());
    let m;
    if (m = line.match(/^[-*] (.*)/)) {
      if (!list) out += "<ul>";
      list = true;
      out += `<li>${inline(m[1])}</li>`;
      continue;
    }
    close();
    if (m = line.match(/^(#{1,4}) (.*)/)) out += `<h4>${inline(m[2])}</h4>`;
    else if (m = line.match(/^&gt; ?(.*)/)) out += `<blockquote>${inline(m[1])}</blockquote>`;
    else if (line == "---") out += "<hr>";
    else if (line) out += `<p>${inline(line)}</p>`;
  }
  close();
  return out;
}
// Release notes hold one <details> block per language: show only the matching one
function pickLang(md) {
  const blocks = md.match(/<details[\s\S]*?<\/details>/g);
  const b = blocks && (blocks.find((x) => x.includes(lang == "en" ? "English</h2>" : "Türkçe</h2>")) || blocks[0]);
  return (b || md).replace(/<summary>[\s\S]*?<\/summary>/g, "").replace(/<\/?[a-zA-Z][^>]*>/g, "");
}
function showNotes(version, md, ready) {
  let box2 = $("upd");
  if (!box2) {
    box2 = document.createElement("div");
    box2.id = "upd";
    document.body.append(box2);
  }
  const title = ready === null ? L(`Sürüm ${version} notları`, `Release notes for ${version}`) : ready ? L(`Güncelleme hazır: ${version}`, `Update ready: ${version}`) : L(`Güncelleme indiriliyor: ${version}`, `Downloading update: ${version}`);
  const btns = ready ? `<button onclick="closeNotes()">${L("Sonra", "Later")}</button><button class="on" onclick="lime.install()">${L("Yeniden başlat ve kur", "Restart and install")}</button>` : `<button onclick="closeNotes()">${L("Kapat", "Close")}</button>`;
  box2.innerHTML = `<div class="upc"><h3>${esc(title)}</h3><div class="upn">${md ? mdHtml(pickLang(md)) : `<p>${L("Sürüm notları alınamadı.", "Release notes could not be loaded.")}</p>`}</div><div class="upb">${btns}</div></div>`;
}
function closeNotes() {
  const b = $("upd");
  if (b) b.remove();
}
async function currentNotes() {
  if (!window.lime || !lime.notes) return log(L("Sürüm notları yalnızca masaüstü uygulamasında gösterilir.", "Release notes are only shown in the desktop app."), "wr");
  $("md").style.display = "none";
  showNotes(APP_VERSION, await lime.notes(APP_VERSION), null);
}
const baseCfg = cfgHtml;
cfgHtml = () => baseCfg() + `<br><br><button onclick="currentNotes()">${L("Bu sürümün notlarını göster", "Show this version's release notes")}</button>`;
if (window.lime && lime.install) {
  let shown = "";
  const show = (s) => {
    if (s && s.status == "downloaded" && shown != s.version) {
      shown = s.version;
      showNotes(s.version, s.notes, true);
    }
  };
  lime.onUpdate(show);
  lime.pending().then(show);
}
