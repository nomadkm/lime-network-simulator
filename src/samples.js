// Ready-made example topologies
const mkd = (t, x, y) => {
  const d = newDev(t, x, y);
  devs.push(d);
  return d;
};
const mkl = (a, b, c) => addLink(a.id, b.id, c, c == "fiber" ? "sm" : "5e").l;
const SAMPLES = [
  {
    id: "home",
    n: ["Ev Ağı (FTTx)", "Home Network (FTTx)"],
    d: ["OLT → ONT → Wi-Fi’li router; bir switch, DHCP ve Wi-Fi istemcileri.", "OLT → ONT → router with Wi-Fi; a switch, DHCP and Wi-Fi clients."],
    build() {
      const olt = mkd("olt", 60, 220), ont = mkd("ont", 240, 220), rt = mkd("router", 420, 220), sw = mkd("switch", 420, 380), pc = mkd("pc", 320, 520), pc2 = mkd("pc", 520, 520), lap = mkd("laptop", 540, 120), ph = mkd("phone", 610, 230), iot = mkd("iot", 550, 330);
      rt.wifi = 1;
      rt.dhsrv = 1;
      for (const d of [pc, pc2, lap, ph, iot]) d.dhcp = 1;
      mkl(olt, ont, "fiber");
      mkl(ont, rt, "straight");
      mkl(rt, sw, "straight");
      mkl(sw, pc, "straight");
      mkl(sw, pc2, "straight");
      mkl(lap, rt, "wifi");
      mkl(ph, rt, "wifi");
      mkl(iot, rt, "wifi");
    }
  },
  {
    id: "office",
    n: ["Küçük Ofis", "Small Office"],
    d: ["Modem, firewall, router, iki switch, sunucu + DNS, access point ve istemciler.", "Modem, firewall, router, two switches, server + DNS, access point and clients."],
    build() {
      const mo = mkd("modem", 60, 260), fw = mkd("firewall", 220, 260), rt = mkd("router", 380, 260), s1 = mkd("switch", 380, 400), s2 = mkd("switch", 580, 400), p1 = mkd("pc", 300, 540), p2 = mkd("pc", 440, 540), p3 = mkd("pc", 580, 540), sv = mkd("server", 700, 300), dn = mkd("dns", 840, 300), ap = mkd("ap", 720, 470), lap = mkd("laptop", 800, 520), ph = mkd("phone", 800, 440);
      rt.dhsrv = 1;
      for (const d of [p1, p2, p3, lap, ph]) d.dhcp = 1;
      mkl(mo, fw, "straight");
      mkl(fw, rt, "cross");
      mkl(rt, s1, "straight");
      mkl(s1, s2, "cross");
      mkl(s1, p1, "straight");
      mkl(s1, p2, "straight");
      mkl(s2, p3, "straight");
      mkl(s2, sv, "straight");
      mkl(dn, sv, "cross");
      mkl(s2, ap, "cross");
      mkl(lap, ap, "wifi");
      mkl(ph, ap, "wifi");
    }
  },
  {
    id: "stp",
    n: ["Yedekli Switch’ler (STP)", "Redundant Switches (STP)"],
    d: ["Üçgen switch döngüsü: STP bir bağlantıyı bloklar. STP’yi kapatıp fırtınayı deneyin.", "A triangle of switches: STP blocks one link. Turn STP off to see the storm."],
    build() {
      const s1 = mkd("switch", 300, 200), s2 = mkd("switch", 560, 200), s3 = mkd("switch", 430, 360), pc = mkd("pc", 160, 200), sv = mkd("server", 700, 200), pc2 = mkd("pc", 430, 500);
      mkl(s1, s2, "cross");
      mkl(s2, s3, "cross");
      mkl(s3, s1, "cross");
      mkl(pc, s1, "straight");
      mkl(sv, s2, "straight");
      mkl(pc2, s3, "straight");
    }
  },
  {
    id: "mesh",
    n: ["Mesh Wi-Fi Ev", "Mesh Wi-Fi Home"],
    d: ["Router + iki mesh düğümü (kablosuz backhaul) ve Wi-Fi istemcileri.", "A router plus two mesh nodes (wireless backhaul) and Wi-Fi clients."],
    build() {
      const rt = mkd("router", 120, 280), m1 = mkd("mesh", 330, 280), m2 = mkd("mesh", 470, 280), ph = mkd("phone", 360, 170), lap = mkd("laptop", 520, 400), iot = mkd("iot", 600, 220);
      rt.dhsrv = 1;
      for (const d of [ph, lap, iot]) d.dhcp = 1;
      mkl(rt, m1, "straight");
      mkl(m1, m2, "wifi");
      mkl(ph, m1, "wifi");
      mkl(lap, m2, "wifi");
      mkl(iot, m2, "wifi");
    }
  }
];
function loadSample(id) {
  const s = SAMPLES.find((x) => x.id == id);
  if (!s) return;
  if (devs.length && S.confirm && !confirm(L("Mevcut topoloji silinip örnek yüklensin mi?", "Replace the current topology with this sample?"))) return;
  snap();
  devs = [];
  links = [];
  pk = [];
  sel = null;
  bad = {};
  view = { x: 40, y: 20, z: 0.9 };
  s.build();
  $("md").style.display = "none";
  panel();
  log(L("Örnek yüklendi: ", "Sample loaded: ") + s.n[lang == "en" ? 1 : 0], "ok");
}
