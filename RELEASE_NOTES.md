## Lime Network Simulator v1.3.0

### Yeni
- **Port sayıları:** Her cihazın sınırlı Eth (bakır) ve SFP (fiber) portu var; portlar otomatik atanır, dolu cihaza kablo takılamaz. Switch ve OLT port sayısı seçilebilir
- **Ayarlar penceresi:** dil (otomatik dahil), animasyon hızı, etiketler (cihaz adı, IP, kablo hızı, port)
- **Manuel güncelleme kontrolü** ve **sürümün otomatik gösterilmesi** (güvenli preload köprüsü)
- **Cihaz yeniden adlandırma** (yan panel veya `F2`), **PNG dışa aktarma**, `Ctrl+S` ile kaydetme
- **Hazır örnek topolojiler:** ev ağı (FTTx), küçük ofis, yedekli switch'ler (STP), mesh ev
- **Ping ×4 istatistikleri** (kayıp, min/ort/maks RTT), **traceroute** ve **DNS ile alan adı üzerinden ping**

### Değişenler
- **Electron 45'e yükseltildi** (güvenlik yamaları), electron-builder 26
- Eski topolojiler açılırken portlar otomatik atanır; port yetmeyen bağlantılar ✘ olarak işaretlenir

### İndirme
- `Lime-Network-Simulator-Setup-1.3.0.exe`: kurulumlu, otomatik güncellenir (önerilen)
- `Lime-Network-Simulator-1.3.0-portable.exe`: taşınabilir, güncellemeler elle indirilir

Windows uyarı verirse **Ek bilgi → Yine de çalıştır** deyin.

Made by Nomad with Claude AI
