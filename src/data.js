// Static data tables: devices, cables, Wi-Fi standards, cable categories, groups, sites, protocols

const DEV = {
  pc: { n: "Bilgisayar", e: "🖥️", mx: 1e3, ip: 1, dte: 1, f: 0, d: "Uç kullanıcı cihazı. IP adresi alır, uygulamaları çalıştırır.", c: "Switch/Hub/AP ile DÜZ kablo, Router/PC ile ÇAPRAZ kablo kullanın." },
  laptop: { n: "Dizüstü", e: "💻", mx: 1e3, ip: 1, w: 1, dte: 1, f: 0, d: "Taşınabilir uç cihaz; kablolu veya kablosuz bağlanır.", c: "Switch ile DÜZ, bilgisayarla ÇAPRAZ kablo." },
  server: { n: "Sunucu", e: "🗄️", mx: 1e4, ip: 1, dte: 1, f: 1, d: "Web, DNS, DHCP, FTP gibi servisleri sağlar.", c: "Switch ile DÜZ (veya fiber). Router ile ÇAPRAZ." },
  switch: { n: "Switch", e: "🔀", mx: 1e4, dte: 0, f: 1, d: "MAC adres tablosuyla çerçeveleri yalnızca ilgili porta iletir (OSI Katman 2). VLAN ve STP destekler.", c: "Uç cihazlarla DÜZ; başka switch/hub ile ÇAPRAZ; router ile DÜZ." },
  hub: { n: "Hub", e: "🔌", mx: 100, dte: 0, f: 0, d: "Gelen veriyi tüm portlara çoğaltır (Katman 1). Çakışma alanı oluşturur.", c: "Uç cihazlarla DÜZ; switch/hub ile ÇAPRAZ." },
  ap: { n: "Access Point", e: "📡", mx: 1e3, wf: 1, ip: 1, dte: 0, f: 0, d: "Kablosuz istemcileri kablolu ağa bağlar (802.11).", c: "Switch ile ÇAPRAZ, router ile DÜZ kablo. Wi-Fi istemcileri için standart (802.11b/g/n/ac/ax) seçin." },
  router: { n: "Router", e: "🧭", mx: 1e4, wf: 1, ip: 1, dte: 1, f: 1, d: "Farklı ağlar arasında IP tabanlı yönlendirme (Katman 3). NAT, OSPF, RIP, BGP.", c: "Switch ile DÜZ; router/PC ile ÇAPRAZ; uzun mesafe için FİBER." },
  firewall: { n: "Firewall", e: "🧱", mx: 1e4, ip: 1, dte: 1, f: 1, d: "Kurallara göre trafiği filtreler, saldırıları engeller.", c: "Router ve switch arasına; Switch ile DÜZ." },
  modem: { n: "Modem", e: "📶", mx: 100, wf: 1, dte: 0, f: 1, d: "Servis sağlayıcı hattını (DSL/Fiber) Ethernet’e çevirir.", c: "Router ile DÜZ kablo veya FİBER." },
  phone: { n: "Akıllı Telefon", e: "📱", dte: 1, f: 0, w: 1, nw: 1, ip: 1, d: "Wi-Fi ile bağlanan mobil cihaz. Kablo portu yoktur.", c: "Yalnızca Wi-Fi: Wi-Fi aracını seçip telefonu Wi-Fi vericisine (AP, Home Gateway, Modem) sürükleyin; AP menzilinde olmalı." },
  iot: { n: "IoT Cihazı", e: "🌡️", dte: 1, f: 0, w: 1, nw: 1, ip: 1, d: "Sensör, akıllı priz, kamera gibi düşük güçlü kablosuz cihazlar.", c: "Yalnızca Wi-Fi: AP menzilinde olmalı. Mesafe arttıkça sinyal ve hız düşer." },
  ddos: { n: "DDoS Temizleme", e: "🛡️", dte: 1, f: 1, mx: 1e4, ip: 1, d: "Trafiği analiz eder; botnet kaynaklı DDoS paketlerini çöpe atar. Saldırı yapan IP’yi bir süre sonra bloklar.", c: "Firewall/router ile ve saldırıdan korunacak sunucunun önüne, trafiğin geçtiği yola yerleştirin. Switch ile DÜZ, router ile ÇAPRAZ kablo." },
  mesh: { n: "Mesh Wi-Fi", e: "🕸️", dte: 0, f: 0, mx: 1e3, wf: 1, ip: 1, d: "Birden fazla düğümle evin her yerine tek ağ gibi Wi-Fi yayar. Düğümler birbirine kablosuz (backhaul) veya kablolu bağlanır ve kendi aralarında kanal çakışması yapmaz.", c: "Router/modeme DÜZ kablo veya Wi-Fi ile bağlanır; diğer mesh düğümleriyle Wi-Fi aracıyla bağlanır. İstemciler menzildeki düğüme Wi-Fi ile bağlanır." },
  dns: { n: "DNS Sunucusu", e: "📖", dte: 1, f: 1, mx: 1e4, ip: 1, d: "Alan adlarını IP adreslerine çevirir. Doğrudan bağlı olduğu sunucuya dünyada popüler bir sitenin adını (google.com, youtube.com…) verir.", c: "Alan adı vermek istediğiniz sunucuya doğrudan ÇAPRAZ kabloyla (aynı grup) veya FİBER ile bağlayın." },
  olt: { n: "OLT", e: "🏢", mx: 1e4, fo: 1, dte: 1, f: 1, ip: 1, d: "FTTx (GPON/EPON) altyapısında servis sağlayıcı tarafındaki optik hat terminali. ONT’leri besler.", c: "Tüm portları yalnızca FİBER’dir; bakır kablo kabul etmez." },
  ont: { n: "ONT", e: "📦", mx: 2500, dte: 0, f: 1, d: "Abone tarafındaki optik ağ sonlandırıcı; fiber hattı Ethernet’e çevirir.", c: "OLT ile FİBER; router ile DÜZ kablo." }
};
const CAB = { straight: { n: "Düz (bakır)", c: "#8bc34a", s: 0.2 }, cross: { n: "Çapraz (bakır)", c: "#ffb74d", s: 0.2 }, fiber: { n: "Fiber optik", c: "#4dd0e1", s: 0.65 }, wifi: { n: "Wi-Fi (kablosuz)", c: "#c792ea", s: 0.2 } };
const STD = { b: { n: "802.11b", r: 300, s: 0.06, v: 11, m: "11 Mbps, 2.4 GHz" }, g: { n: "802.11g", r: 280, s: 0.1, v: 54, m: "54 Mbps, 2.4 GHz" }, n: { n: "802.11n", r: 320, s: 0.2, v: 300, m: "300 Mbps, 2.4/5 GHz" }, ac: { n: "802.11ac", r: 240, s: 0.4, v: 867, m: "867 Mbps, 5 GHz" }, ax: { n: "802.11ax (Wi-Fi 6)", r: 270, s: 0.6, v: 1200, m: "1.2 Gbps+, 2.4/5 GHz" } };
const CAT = { "5": { n: "Cat5", v: 100, m: 100 }, "5e": { n: "Cat5e", v: 1e3, m: 100 }, "6": { n: "Cat6", v: 1e3, m: 100 }, "6a": { n: "Cat6a", v: 1e4, m: 100 }, mm: { n: "Fiber çok modlu", v: 1e4, m: 300 }, sm: { n: "Fiber tek modlu", v: 1e5, m: 2e4 } };
const PROTO = { ARP: "IP→MAC çözümler.", ICMP: "Ping; erişilebilirlik testi.", IP: "Adresleme ve yönlendirme.", TCP: "Güvenilir, bağlantı yönelimli taşıma.", UDP: "Hızlı, bağlantısız taşıma.", DHCP: "Otomatik IP dağıtımı.", DNS: "İsim→IP çözümleme.", HTTP: "Web (HTTPS şifreli).", FTP: "Dosya aktarımı.", SSH: "Güvenli uzak yönetim.", Telnet: "Şifresiz uzak yönetim.", SMTP: "E-posta gönderimi.", STP: "Switch döngü engelleme.", VLAN: "Mantıksal ağ ayrımı (802.1Q).", NAT: "Özel→genel IP çevirisi.", OSPF: "Link-state iç yönlendirme.", RIP: "Mesafe-vektör yönlendirme.", BGP: "İnternet ölçeğinde yönlendirme." };
const GRP = { "Uç Cihazlar": ["pc", "laptop", "phone", "iot", "printer", "camera"], "Ağ Cihazları": ["switch", "hub", "router", "hgw", "modem"], "Kablosuz": ["ap", "mesh"], "Sunucular": ["server", "dns", "nas"], "Güvenlik": ["firewall", "ddos"], "Servis Sağlayıcı (FTTx)": ["olt", "splitter", "ont", "dslam"] };
// [copper (Eth), fiber (SFP)] ports per device; switch and OLT sizes are selectable
const PORTS = { pc: [1, 0], laptop: [1, 0], server: [2, 1], switch: [8, 2], hub: [8, 0], router: [5, 1], firewall: [4, 1], modem: [1, 1], ap: [1, 0], mesh: [2, 0], dns: [2, 1], ddos: [2, 1], olt: [0, 8], ont: [4, 1], phone: [0, 0], iot: [0, 0] };
const SITES = ["google.com", "youtube.com", "facebook.com", "wikipedia.org", "amazon.com", "instagram.com", "x.com", "netflix.com", "whatsapp.com", "tiktok.com", "linkedin.com", "reddit.com", "yahoo.com", "microsoft.com", "apple.com", "github.com", "twitch.tv", "spotify.com", "zoom.us", "openai.com"];

// v1.4.0 devices
Object.assign(DEV, {
  printer: { n: "Yazıcı", e: "", mx: 1e3, ip: 1, w: 1, dte: 1, f: 0, d: "Ağ üzerinden yazdırma sunar.", c: "Switch ile DÜZ kablo veya Wi-Fi." },
  camera: { n: "IP Kamera", e: "", mx: 100, ip: 1, w: 1, dte: 1, f: 0, d: "Görüntüyü ağa aktaran kamera. Botnet saldırılarının sık hedefidir.", c: "Switch ile DÜZ kablo veya Wi-Fi." },
  nas: { n: "NAS", e: "", mx: 2500, ip: 1, dte: 1, f: 0, d: "Ağa bağlı depolama cihazı; dosyaları paylaşır.", c: "Switch ile DÜZ, router ile ÇAPRAZ kablo." },
  splitter: { n: "Optik Splitter", e: "", mx: 2500, dte: 0, f: 1, fo: 1, d: "PON hattında tek fiberi birçok aboneye bölen pasif cihaz.", c: "OLT → Splitter → ONT, tamamı FİBER." },
  dslam: { n: "DSLAM", e: "", mx: 100, mxf: 1e4, ip: 1, dte: 1, f: 1, d: "Servis sağlayıcıda abone DSL hatlarını toplar.", c: "Modem ile DÜZ (bakır hat); üst bağlantı FİBER." }
});
Object.assign(PORTS, { printer: [1, 0], camera: [1, 0], nas: [2, 0], splitter: [0, 9], dslam: [8, 2] });

// Home Gateway: consumer router + switch + Wi-Fi + DHCP in one box
Object.assign(DEV, {
  hgw: { n: "Home Gateway", e: "", mx: 1e3, ip: 1, wf: 1, l3: 1, auto: 1, dte: 1, f: 0, d: "Ev tipi ağ geçidi: router, switch, Wi-Fi erişim noktası ve DHCP sunucusu tek kutuda. Wi-Fi her zaman açıktır.", c: "ONT, modem, switch veya bilgisayara bakır kabloyla bağlanır; portları kabloyu kendisi algılar (auto-MDIX), DÜZ de ÇAPRAZ da çalışır." }
});
DEV.router.l3 = 1;
delete DEV.router.wf;
PORTS.hgw = [5, 0];
const isR = (d) => !!DEV[d.type].l3;
// selectable port counts per device: [Ethernet options, fiber options]
const PORT_OPT = { switch: [[8, 16, 24, 48], [2, 4]], hub: [[4, 8, 16, 24]], router: [[2, 5, 8, 12], [1, 2, 4]], hgw: [[5, 9]], firewall: [[4, 8, 12, 16], [1, 2, 4]], modem: [[1, 4], [1, 2]], ap: [[1, 2]], mesh: [[2, 3, 4]], server: [[1, 2, 4], [1, 2, 4]], dns: [[1, 2, 4], [1, 2]], nas: [[1, 2, 4]], ddos: [[2, 4, 8], [1, 2, 4]], olt: [null, [4, 8, 16]], ont: [[1, 2, 4]], splitter: [null, [9, 17, 33]], dslam: [[8, 16, 24, 48], [1, 2, 4]] };
