// Small hidden extras (easter eggs)
window.LIME_MODE = false;
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const idx = () => lang == "en" ? 1 : 0;

// 1) Konami code: lime rain, and packets turn into limes (toggle)
const KON = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let kpos = 0;
function limeRain() {
  const c = document.createElement("canvas");
  c.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:50";
  c.width = innerWidth;
  c.height = innerHeight;
  document.body.append(c);
  const g = c.getContext("2d"), d = Array.from({ length: 60 }, () => ({ x: Math.random() * c.width, y: -Math.random() * c.height, v: 2 + Math.random() * 4, s: 18 + Math.random() * 22 }));
  let t = 0;
  (function f() {
    g.clearRect(0, 0, c.width, c.height);
    for (const p of d) {
      p.y += p.v;
      const im = imgOf("lemon", "");
      if (im.complete && im.naturalWidth) g.drawImage(im, p.x, p.y, p.s, p.s);
    }
    if (++t < 420) requestAnimationFrame(f);
    else c.remove();
  })();
}
let kbuf = "";
function toggleLime() {
  LIME_MODE = !LIME_MODE;
  limeRain();
  log(LIME_MODE ? L("🍋 Lime modu açıldı! Paketler artık limon. (Aynı tuşlarla kapat.)", "🍋 Lime mode on! Packets are lemons now. (Enter the same keys to turn it off.)") : L("🍋 Lime modu kapandı.", "🍋 Lime mode off."), "ok");
}
addEventListener("keydown", (e) => {
  if (e.repeat) return;
  const tg = e.target || {}, typing = tg.isContentEditable || tg.tagName == "TEXTAREA" || tg.tagName == "INPUT" && tg.type != "checkbox" && tg.type != "file";
  if (typing) return;
  if (tg.tagName == "SELECT" && e.key.startsWith("Arrow")) {
    e.preventDefault();
    tg.blur();
  }
  const k = e.key.length == 1 ? e.key.toLowerCase() : e.key;
  kpos = k == KON[kpos] ? kpos + 1 : k == KON[0] ? 1 : 0;
  kbuf = e.key.length == 1 ? (kbuf + k).slice(-4) : "";
  if (kpos == KON.length) {
    kpos = 0;
    toggleLime();
  } else if (kbuf == "lime") {
    kbuf = "";
    toggleLime();
  }
}, true);

// 2) Click the logo 7 times quickly: a networking fun fact
const FACTS = [
  ["İlk ping programı 1983'te Mike Muuss tarafından yazıldı; adını sonar sesinden aldı.", "The first ping program was written by Mike Muuss in 1983 and named after the sound of sonar."],
  ["Ethernet, 1970'lerin başında Xerox PARC'ta Bob Metcalfe ve ekibi tarafından geliştirildi.", "Ethernet was developed in the early 1970s at Xerox PARC by Bob Metcalfe and his team."],
  ["RJ45 aslında yanlış bir addır; konektörün doğru adı 8P8C'dir.", "RJ45 is technically a misnomer; the connector is properly called 8P8C."],
  ["IPv4'te yaklaşık 4,3 milyar adres vardır ve çoktan tükendi.", "IPv4 has about 4.3 billion addresses, and they have long since run out."],
  ["Dünyanın ilk web kamerası, Cambridge'de bir kahve makinesini izlemek için kuruldu.", "The world's first webcam was set up in Cambridge to watch a coffee pot."],
  ["E-postada @ işaretini 1971'de Ray Tomlinson kullanmaya başladı.", "Ray Tomlinson started using the @ sign in email in 1971."],
  ["İlk kayıtlı alan adı symbolics.com'dur (1985).", "The first registered domain name was symbolics.com (1985)."]
];
let lc = 0, lt = 0;
const logo = document.querySelector("#top b");
if (logo) logo.addEventListener("click", () => {
  const now = Date.now();
  lc = now - lt < 1500 ? lc + 1 : 1;
  lt = now;
  if (lc >= 7) {
    lc = 0;
    log("💡 " + L("Biliyor muydun? ", "Did you know? ") + pick(FACTS)[idx()], "ok");
  }
});

// 3) Special device names
const NAMES = {
  "skynet": ["🤖 Skynet çevrimiçi... Merak etme, sadece ping gönderiyorum.", "🤖 Skynet is online... Don't worry, I only send pings."],
  "matrix": ["💊 Kırmızı hap mı, mavi hap mı? Hangisini seçersen seç, RTT değişmez.", "💊 Red pill or blue pill? Either way, the RTT stays the same."],
  "hal 9000": ["🔴 Üzgünüm, o paketi gönderemem.", "🔴 I'm sorry, I can't send that packet."],
  "chuck norris": ["💪 Chuck Norris paket göndermez; paketler onu bulmak için kendi koşar.", "💪 Chuck Norris doesn't send packets; packets run to him on their own."],
  "wifi şifresi": ["🔑 Şifre: 12345678. Güvenli değil ama akılda kalıcı.", "🔑 Password: 12345678. Not secure, but memorable."],
  "localhost": ["🏠 Bu cihaz artık localhost! Ama ağda başka cihazlar da var; gerçek localhost sadece kendi kendine ping atar.", "🏠 This device is now localhost! But other devices exist on the network; the real localhost only pings itself."],
  "teapot": ["☕ Bu cihaza HTTP paketi gönderirsen bir sürpriz var.", "☕ Send this device an HTTP packet for a surprise."],
  "çaydanlık": ["☕ Bu cihaza HTTP paketi gönderirsen bir sürpriz var.", "☕ Send this device an HTTP packet for a surprise."]
};
const _setName = setName;
setName = function(v) {
  _setName(v);
  const m = NAMES[v.trim().toLowerCase()];
  if (m) log(m[idx()], "wr");
};

// 4) Special names in the DNS name box
const HOME = ["🏠 127.0.0.1: Evin yeri gibisi yok. RTT 0.0 ms, kayıp %0.", "🏠 127.0.0.1: There's no place like home. RTT 0.0 ms, loss 0%."];
const HOSTS = {
  "localhost": HOME,
  "127.0.0.1": HOME,
  "::1": HOME,
  "lime": ["🍋 lime.dev: Buradan ekşi ama güvenli bir cevap geliyor.", "🍋 lime.dev: a sour but safe reply comes from here."],
  "lime.dev": ["🍋 lime.dev: Buradan ekşi ama güvenli bir cevap geliyor.", "🍋 lime.dev: a sour but safe reply comes from here."],
  "nomadkm": ["🛠 nomadkm: Bu simülatörü yapan kişi. Selam!", "🛠 nomadkm: the person who built this simulator. Say hi!"],
  "8.8.8.8": ["🔍 8.8.8.8 bu simülasyonda yok, ama gerçek dünyada Google'ın DNS sunucusudur.", "🔍 8.8.8.8 isn't in this simulation, but in the real world it is Google's DNS server."],
  "1.1.1.1": ["🔍 1.1.1.1 bu simülasyonda yok, ama gerçek dünyada Cloudflare'in DNS sunucusudur.", "🔍 1.1.1.1 isn't in this simulation, but in the real world it is Cloudflare's DNS server."],
  "0.0.0.0": ["🕳 0.0.0.0: Hiçbir yere gitmeyen adres. Paket kara delikte kayboldu.", "🕳 0.0.0.0: the address that goes nowhere. The packet vanished into a black hole."],
  "255.255.255.255": ["📢 Broadcast! Herkes duydu, kimse cevap vermedi.", "📢 Broadcast! Everyone heard it, nobody answered."]
};
const _sendName = sendName;
sendName = function(id, nm) {
  const m = HOSTS[nm.trim().toLowerCase()];
  if (m) return log(m[idx()], "ok");
  return _sendName(id, nm);
};

// 5) Now and then the loading screen is silly
const lp = document.querySelector("#load p");
if (lp && Math.random() < 0.1) lp.textContent = pick(L(["Kablolar düzleştiriliyor...", "Paketler sıraya diziliyor...", "Limonlar sıkılıyor..."], ["Straightening the cables...", "Lining up the packets...", "Squeezing the limes..."]));
