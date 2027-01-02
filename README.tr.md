# Lime Network Simulator

[English](README.md) · **Türkçe**

Lime Network Simulator, öğrenmek ve denemek için yazılmış ücretsiz, açık kaynaklı bir masaüstü ağ simülatörüdür. Cihazları tuvale yerleştirir, kablolarla bağlar, paket gönderir ve trafiğin nerede, neden takıldığını görürsün. ns-3 veya Packet Tracer gibi simülatörlerin mantığıyla çalışır, ancak kod yazmadan, tamamen görsel arayüzle kullanılır.

Uygulama Electron ile yapılmış bir masaüstü programıdır. Arayüz, ek kütüphane kullanmayan sade bir HTML/CSS/JavaScript sayfasıdır ve Türkçe ile İngilizce olarak kullanılabilir.

## İndirme

Uygulamayı kullanmak için Node.js, npm veya başka bir şey kurman gerekmez. Bu deponun **Releases** sayfasını aç ve en son sürümdeki dosyalardan birini indir:

- `Lime-Network-Simulator-Setup-<sürüm>.exe`: kurulum dosyası. Önerilen sürüm, çünkü yeni sürüm çıktığında kendini günceller.
- `Lime-Network-Simulator-<sürüm>-portable.exe`: taşınabilir sürüm. Kurulum gerektirmez ama güncellemeleri elle indirmen gerekir.

Uygulama dijital olarak imzalı olmadığı için Windows ilk açılışta "Windows bilgisayarınızı korudu" uyarısı gösterebilir. **Ek bilgi → Yine de çalıştır** de.

## Fikir

Bir bağlantı ya doğrudur ya yanlıştır. Doğru bağlantıdan veri akar, yanlıştan akmaz. Yanlış kablo seçersen, kabloyu çıkarılmış bırakırsan, cihazı çok uzağa koyarsan veya bir adresi yanlış ayarlarsan simülatör bunu gösterir ve debug günlüğü nedenini açıklar. Amaç, ağ cihazlarının nasıl kablolandığını ve bazı kurulumların neden çalışmadığını deneyerek öğrenmektir.

Proje boş açılır. Her şeyi kendin kurarsın ya da hazır örneklerden birini yüklersin.

## Özellikler

### Cihazlar

Cihazlar sol panelde kategorilere ayrılmıştır:

- **Uç cihazlar:** bilgisayar, dizüstü, akıllı telefon, IoT cihazı
- **Ağ cihazları:** switch, hub, router, Home Gateway, modem
- **Kablosuz:** access point, mesh Wi-Fi düğümü
- **Sunucular:** sunucu, DNS sunucusu
- **Güvenlik:** firewall, DDoS temizleme sunucusu
- **Servis sağlayıcı (FTTx):** OLT, ONT

Bir cihazı seçince sağ panelde ne işe yaradığı, nasıl kablolanacağı, adresleri ve ayarları görünür. Cihazlar yan panelden veya `F2` ile yeniden adlandırılabilir.

### Kablolar ve kurallar

- **Düz ve çapraz kablo (bakır):** Cat5, Cat5e, Cat6 ve Cat6a seçenekleriyle. Cihazlar iki gruba ayrılır; farklı gruptaki cihazlar düz, aynı gruptaki cihazlar çapraz kablo ister.
- **Fiber** (çok modlu ve tek modlu): yalnızca fiber portu olan cihazlarda. OLT yalnızca fiber kabul eder.
- **Wi-Fi:** bir verici ile kablosuz bir istemci arasında.
- İki cihaz arasına yalnızca bir kablo çekilebilir. Kablolar çıkarılabilir, takılabilir, silinebilir veya başka bir türe çevrilebilir.
- **Mesafe önemlidir.** Tuvaldeki ölçek 1 piksel = 0,25 metredir. Bakır en fazla 100 metre gider, 50 metreden sonra hız düşmeye başlar, 100 metreyi aşınca bağlantı çalışmaz. Çok modlu fiber 300 metreye kadar gider.
- **Gerçek hız**, kablo kategorisi, mesafe ve iki cihazın port hızından en düşüğüdür. Bilgisayar ve dizüstünde Ethernet hızı ayarlanabilir (100 Mbps – 10 Gbps).

### VLAN ve router arayüzleri

Her switch portu bir VLAN'a atanabilir veya trunk yapılabilir. Router'ın her portuna ayrı IP ve VLAN alt arayüzleri verilebilir; böylece VLAN'lar arasında yönlendirme yapar. Cihaz seçimi, üzerine gelince açılan kategorili bir menüdür; yazıcı, IP kamera, NAS, optik splitter ve DSLAM cihazları da vardır.

### Firewall, çoklu seçim ve güncelleme

Firewall, üzerinden geçen trafiği sıralı izin/engel kurallarıyla (protokol, kaynak, hedef) ve varsayılan politikayla süzer; yanıtlar geçer. `Shift`+sürükle veya `Shift`+tıkla ile birden fazla cihaz seçip taşıyabilir, kopyalayabilir (`Ctrl+C`/`Ctrl+V`), çoğaltabilir (`Ctrl+D`) veya silebilirsin. PNG kaydetme topolojinin tamamını kapsar, güncelleme penceresi sürüm notlarını gösterir.

### Portlar

Her cihazın sınırlı sayıda Eth (bakır) ve SFP (fiber) portu vardır: örneğin bilgisayarda 1, switch'te 8/16/24/48 artı 2 SFP, router'da 5 artı 1 SFP, OLT'de 4/8/16 PON portu. Ağ cihazlarının port sayısı seçilebilir (ONT/OLT PON, splitter SC/APC kullanır). Kablo çekince portlar otomatik atanır ve yan panelde (port etiketlerini açarsan kablo üzerinde de) görünür. Boş portu kalmayan cihaza yeni kablo takılamaz. Akıllı telefon ve IoT cihazlarının kablo portu yoktur.

### Wi-Fi

- 802.11b, g, n, ac ve ax standartları; her birinin menzili, hızı ve bandı farklıdır. Sinyal mesafeyle azalır, menzil dışında bağlantı kurulmaz.
- **Kanal çakışması:** aynı bantta kanalı yakın ve menzili kesişen vericiler birbirine parazit yapar (kırmızı çemberlerle gösterilir) ve hızı düşürür. 1, 6 ve 11 gibi birbirinden uzak kanallar seçmek çözer.
- Home Gateway'de Wi-Fi her zaman açıktır; router'larda Wi-Fi yoktur. Mesh düğümleri birbirine kablosuz bağlanabilir ve kendi aralarında çakışmaz. İstemciler kendi Wi-Fi sürümlerini seçebilir.

### Adresleme, DHCP ve DNS

- IP alabilen her cihaz `192.168.1.0/24` içinde rastgele ve benzersiz bir adres alır. IP, önek uzunluğu ve varsayılan ağ geçidi düzenlenebilir.
- Farklı alt ağlardaki cihazlar için yolda bir router olmalı ve iki tarafta da ağ geçidi o router'ın adresine ayarlanmalıdır. Aksi halde debug günlüğü eksik olanı söyler. Uyuşmayan önek uzunlukları ve tekrarlanan IP'ler algılanır.
- Router veya sunucu **DHCP sunucusu** olabilir. DHCP kullanan istemci, router'a geçmeden ulaşabildiği bir sunucudan adres, önek ve ağ geçidi alır; bulamazsa `169.254.x.x` (APIPA) adresine düşer.
- Bir sunucuya doğrudan bağlı **DNS sunucusu**, ona popüler bir sitenin adını (örneğin `google.com`) verir. Bu ada ping atabilirsin.

### Paketler, gecikme ve tanılama

- Paketler kablo üzerinde ilerler, paket bir cihaza varınca cihaz kutusu parlar ve yanıt geri döner. Protokolü (ICMP, ARP, TCP, UDP, HTTP, DNS, DHCP) seçerek paketi renklendirip etiketleyebilirsin.
- Gecikme; kablo türüne, mesafeye, cihaz işlem süresine ve Wi-Fi sinyaline bağlıdır. Zayıf Wi-Fi ve çok uzun bakır kablolar paket kaybına yol açar.
- **Ping ×4**, gönderilen, alınan, kayıp ve min/ort/maks gidiş-dönüş süresini yazar. **Traceroute** her atlamayı adı, IP'si ve süresiyle listeler. Ad kutusuna bir alan adı yazılırsa ping DNS üzerinden gider.
- Simülasyonu istediğin an durdurup devam ettirebilirsin. Debug günlüğü paketin hedefe neden ulaşamadığını açıklar, sorunlu kablo kırmızı yanıp söner.

### Switch döngüleri ve STP

Switch'leri döngü olacak şekilde bağlayınca, STP açıksa yedek bağlantı otomatik bloklanır (turuncu gösterilir). STP kapalıysa döngü broadcast fırtınasına yol açar ve paketler düşer. STP ve ARP koruması (DAI) her switch için ayrı ayarlanır.

### Güvenlik simülasyonu

Bilgisayar, dizüstü, akıllı telefon ve IoT cihazları saldırgan yapılabilir:

- **Botnet / DDoS:** sunucuları paket yağmuruna tutar ve çökertebilir. DDoS temizleme sunucusu saldırıyı atar ve kaynak IP'yi bloklar; firewall bir kısmını düşürür.
- **Port tarama** ve **SSH kaba kuvvet:** firewall saldırganı tespit edip bloklar. Firewall yoksa açık portlar bulunur ya da sunucu ele geçirilir.
- **ARP zehirleme:** aynı yerel ağdaki trafiği dinler. Switch'te DAI açılırsa engellenir.

Bloklanan cihazın yan panelden IP'sini sıfırlaması gerekir.

### Öğrenme araçları

- Cihazlar, kablolar, protokoller, kullanım ve hakkında sayfalarıyla uygulama içi **rehber**.
- **Görevler:** dokuz uygulamalı laboratuvar (ilk ağ, alt ağlar, DHCP, Wi-Fi, FTTx, STP, DDoS savunması, port taramayı durdurma, ARP zehirlemeyi engelleme). Uygulama topolojini kontrol eder ve tamamlanan görevleri hatırlar.
- **Örnekler:** hazır topolojiler (FTTx'li ev ağı, küçük ofis, yedekli switch'ler, mesh ev).

### Günlük kullanım

- Topolojiyi `.lime.json` dosyasına kaydetme ve açma, tuvali PNG olarak dışa aktarma, geri alma ve yineleme.
- **Ayarlar:** dil (otomatik, Türkçe, İngilizce), vurgu rengi, arayüz boyutu, ızgara ve yakalama, animasyonlar (paket izi, halka efektleri), animasyon hızı ve etiketler (cihaz adları, IP'ler, kablo hızları, portlar).
- **İlk açılış turu:** İlk çalıştırmada ne yapılacağını gösteren kısa bir rehberli tur çıkar; Ayarlar'dan yeniden gösterilebilir.
- **Güncelleme:** kurulu sürüm açılışta GitHub'da yeni sürüm olup olmadığına bakar, arka planda indirir ve yeniden başlatmanı ister. Ayarlar'dan elle de denetlenebilir.

## Kontroller

| İşlem | Nasıl |
| --- | --- |
| Cihaz ekleme | Panelden seç, tuvale tıkla |
| Cihazları bağlama | Bir kablo seç, bir cihazdan diğerine sürükle |
| Gezinme | Boş alanda sol veya sağ tuşla sürükle |
| Yakınlaştırma | Fare tekerleği |
| Seçme / taşıma | Cihaza tıkla / sürükle |
| Seçileni silme | `Delete` |
| Aracı iptal etme | `Esc` |
| Geri al / yinele | `Ctrl+Z` / `Ctrl+Y` |
| Kaydetme | `Ctrl+S` |
| Cihazı yeniden adlandırma | `F2` |

## Proje yapısı

```
index.html      Sayfa iskeleti
style.css       Görünüm
main.js         Electron kabuğu (pencere, otomatik güncelleme, IPC)
preload.js      Sayfaya yalnızca sürüm ve güncelleme işlevlerini açan güvenli köprü
icon.ico        Uygulama ikonu
src/
  settings.js   Ayarlar (localStorage) ve uygulama sürümü
  icons.js      SVG ikon seti (cihazlar, kablolar, arayüz, tuval rozetleri)
  data.js       Cihazlar, kablolar, Wi-Fi standartları, kablo kategorileri, port sayıları
  i18n.js       Türkçe/İngilizce metinler, çeviri yardımcıları, rehber metinleri
  core.js       Ortak durum, yardımcılar, geri al/yinele geçmişi
  sim.js        Simülasyon: bağlantı, port, hız, gecikme, Wi-Fi, STP, IP/DHCP, saldırılar, görevler, paketler, ping/traceroute
  net.js        VLAN, router arayüzleri ve yol bulma
  samples.js    Hazır örnek topolojiler
  actions.js    Yan panel işlemleri, kaydet/aç, PNG, ayarlar penceresi
  ui.js         Paneller, rehber, tuval çizimi, fare/klavye ve düğme işleyicileri
  extras.js     Küçük ekstralar
  tour.js       İlk açılış turu
  advanced.js   Firewall kuralları, çoklu seçim, PNG kaydetme
  updates.js    Güncelleme penceresi ve sürüm notları
  app.js        Başlangıç
```

Betikler `index.html` içinde bu sırayla yüklenir ve değişkenlerini paylaşır; derleme adımı gerekmez. Yeni bir cihaz eklemek için `src/data.js` dosyasından başla; kuralları için `src/sim.js`, İngilizce metni için `src/i18n.js` dosyasına bak.

## Kaynak koddan derleme

Güncel bir LTS Node.js sürümü gerekir.

```
npm install
npm start
```

Windows kurulum dosyasını ve taşınabilir .exe'yi üretmek için:

```
npm run dist
```

Çıktı `dist/` klasörüne yazılır. Kurulum dosyasını, taşınabilir .exe'yi, `latest.yml` ve `.blockmap` dosyasını bir GitHub sürümüne yükle; otomatik güncelleme `latest.yml` dosyasına ihtiyaç duyar.

Sorun giderme:

- Derleme sırasında `Cannot create symbolic link`: terminali yönetici olarak aç ya da Windows'ta Geliştirici Modu'nu etkinleştir.
- `npm start` sırasında `Electron failed to install correctly`: `node node_modules/electron/install.js` komutunu çalıştırıp tekrar dene.

## Sınırlamalar

Bu bir eğitim aracıdır, gerçek bir ağ yığını değildir. Alt ağ ve DHCP basitleştirilmiştir: statik yönlendirme tablosu yoktur (router'ların birbirlerinin ağlarını bildiği varsayılır), NAT ve gerçek DNS çözümlemesi simüle edilmez. STP her zaman en düşük numaralı switch'i kök seçer ve port rollerini modellemez. Saldırılar basitleştirilmiş modellerdir. Seçtiğin protokol yalnızca paketi etiketler ve renklendirir.

## Katkı ve geri bildirim

Hata bildirimleri ve fikirler **Issues** bölümünde memnuniyetle karşılanır. Hata bildirirken kurduğun topolojiyi anlat ve debug günlüğündeki mesajı ekle. Pull request'ler de açıktır.

## Lisans

MIT, ayrıntılar `LICENSE` dosyasında.

---

Made by Nomad with Claude AI · https://github.com/nomadkm
