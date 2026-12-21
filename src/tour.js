// First-run guided tour (spotlight + tooltip cards)
const TOUR = [
  { t: ["Hoş geldin!", "Welcome!"], d: ["Lime Network Simulator'a hoş geldin. Kısa bir turla nasıl kullanılacağını gösterelim.", "Welcome to Lime Network Simulator. Here is a quick tour of how it works."] },
  { sel: "#pal", t: ["1. Cihaz ekle", "1. Add devices"], d: ["Soldan bir cihaz seç, sonra tuvale tıkla. Cihaz tıkladığın yere yerleşir.", "Pick a device on the left, then click the canvas. It is placed where you click."] },
  { sel: '#pal button[data-t="straight"]', t: ["2. Kablo çek", "2. Connect with cables"], d: ["Bir kablo türü seç ve bir cihazdan diğerine sürükle. ✔ doğru, ✘ yanlış bağlantıdır; yanlış bağlantıdan veri akmaz.", "Pick a cable type and drag from one device to another. ✔ is a valid link, ✘ a wrong one; no data flows over a wrong link."] },
  { sel: "#cw", t: ["Tuval", "The canvas"], d: ["Boş alanda sol ya da sağ tuşla sürükleyerek gez, fare tekerleğiyle yakınlaştır. Cihazları sürükleyerek taşıyabilirsin.", "Drag an empty area with the left or right mouse button to pan, and use the wheel to zoom. Drag devices to move them."] },
  { sel: "#ping", t: ["3. Paket gönder", "3. Send a packet"], d: ["Bu düğmeye bas, sonra önce kaynak, sonra hedef cihaza tıkla. Paketin yolculuğunu izle.", "Press this button, then click the source and then the destination device. Watch the packet travel."] },
  { sel: "#run", t: ["Çalıştır / duraklat", "Run / pause"], d: ["Simülasyonu istediğin an durdurup devam ettirebilirsin.", "Pause and resume the simulation whenever you like."] },
  { sel: "#log", t: ["Debug günlüğü", "Debug log"], d: ["Paket hedefe ulaşamazsa nedenini burada yazar: yanlış kablo, çıkarılmış kablo, IP hatası ve daha fazlası.", "If a packet cannot reach its destination, the reason appears here: wrong cable, unplugged cable, IP error and more."] },
  { sel: "#side", t: ["Yan panel", "Side panel"], d: ["Bir cihazı ya da kabloyu seçince ayrıntıları, nasıl kablolanacağı ve ayarları burada görünür. Cihazı buradan yeniden adlandırabilirsin.", "Select a device or cable to see its details, cabling tips and settings here. You can also rename devices here."] },
  { sel: "#smp", t: ["Hazır örnekler", "Ready-made samples"], d: ["Sıfırdan başlamak istemezsen bir örnek topoloji yükle ve üzerinde dene.", "Don't want to start from scratch? Load a sample topology and experiment with it."] },
  { sel: "#tasks", t: ["Görevler", "Tasks"], d: ["Adım adım öğrenmek için hazır görevleri çöz. Uygulama çözümünü kontrol eder.", "Solve the ready-made tasks to learn step by step. The app checks your solution."] },
  { sel: "#cfg", t: ["Ayarlar", "Settings"], d: ["Dil, vurgu rengi, animasyonlar, etiketler ve daha fazlası burada. Bu turu da buradan yeniden başlatabilirsin.", "Language, accent color, animations, labels and more live here. You can also restart this tour from there."] },
  { t: ["Hazırsın!", "You're ready!"], d: ["İyi eğlenceler! Takıldığında Rehber'e göz atabilirsin.", "Have fun! Check the Guide whenever you get stuck."] }
];
let tourI = 0, tourEl = null;
function tourKey(e) {
  if (e.key == "Escape") {
    e.stopPropagation();
    tourEnd();
  } else if (e.key == "ArrowRight" || e.key == "Enter") {
    e.preventDefault();
    e.stopPropagation();
    tourGo(1);
  } else if (e.key == "ArrowLeft") {
    e.preventDefault();
    e.stopPropagation();
    tourGo(-1);
  }
}
function startTour() {
  if (tourEl) tourEl.remove();
  tourI = 0;
  tourEl = document.createElement("div");
  tourEl.id = "tour";
  tourEl.innerHTML = '<div class="tspot"></div><div class="tcard"></div>';
  document.body.append(tourEl);
  addEventListener("keydown", tourKey, true);
  addEventListener("resize", tourShow);
  tourShow();
}
function tourEnd() {
  if (!tourEl) return;
  tourEl.remove();
  tourEl = null;
  removeEventListener("keydown", tourKey, true);
  removeEventListener("resize", tourShow);
  S.tour = 1;
  saveS();
  $("pal").scrollTop = 0;
}
function tourGo(d) {
  tourI += d;
  if (tourI >= TOUR.length) return tourEnd();
  if (tourI < 0) tourI = 0;
  tourShow();
}
function tourShow() {
  if (!tourEl) return;
  const s = TOUR[tourI], i = lang == "en" ? 1 : 0, card = tourEl.querySelector(".tcard"), spot = tourEl.querySelector(".tspot");
  const el = s.sel ? document.querySelector(s.sel) : null;
  if (el && el.scrollIntoView) el.scrollIntoView({ block: "center" });
  let r = el ? el.getBoundingClientRect() : null;
  if (r && (!r.width || !r.height)) r = null;
  if (r) {
    const m = 6;
    Object.assign(spot.style, { left: r.left - m + "px", top: r.top - m + "px", width: r.width + 2 * m + "px", height: r.height + 2 * m + "px", boxShadow: "" });
  } else Object.assign(spot.style, { left: innerWidth / 2 + "px", top: innerHeight / 2 + "px", width: "0px", height: "0px", boxShadow: "0 0 0 9999px rgba(8,11,15,.72)" });
  const last = tourI == TOUR.length - 1;
  card.innerHTML = `<h3>${s.t[i]}</h3><p>${s.d[i]}</p><div class="tnav"><span class="tdots">${TOUR.map((_, k) => `<i class="${k == tourI ? "a" : ""}"></i>`).join("")}</span>${last ? "" : `<button class="tskip" onclick="tourEnd()">${L("Atla", "Skip")}</button>`}${tourI ? `<button onclick="tourGo(-1)">${L("Geri", "Back")}</button>` : ""}<button class="on" onclick="tourGo(1)">${last ? L("Bitir", "Finish") : L("İleri", "Next")}</button></div>`;
  const cw = 340, ch = card.offsetHeight || 170, vw = innerWidth, vh = innerHeight, g = 14;
  let x, y;
  if (!r) {
    x = (vw - cw) / 2;
    y = (vh - ch) / 2;
  } else if (r.width > vw * 0.5 && r.height > vh * 0.4) {
    x = r.left + (r.width - cw) / 2;
    y = r.top + (r.height - ch) / 2;
  } else {
    const below = [r.left, r.bottom + g], right = [r.right + g, r.top], left = [r.left - cw - g, r.top], above = [r.left, r.top - ch - g];
    const c = r.bottom < 70 ? [below, left, right, above] : [right, left, below, above];
    const f = c.find(([a, b]) => a >= 8 && b >= 8 && a + cw <= vw - 8 && b + ch <= vh - 8);
    [x, y] = f || [r.left, r.bottom + g];
  }
  card.style.left = Math.min(Math.max(8, x), vw - cw - 8) + "px";
  card.style.top = Math.min(Math.max(8, y), vh - ch - 8) + "px";
}
