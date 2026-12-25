# Yeşil Market — Arayüz ve Tasarım Deposu (Takım Leylak)

- **Ders:** İnternet Programcılığı I (2026-2027 Güz)
- **Tasarımcı:** Arda Kaçmaz (`222503074`)
- **Canlı Arayüz Önizlemesi:** https://ardakcz.github.io/yesil-market/

> **Not:** Bu depo yalnızca **HTML, CSS ve JS arayüz/tasarım** katmanını içerir. Veritabanı ve PHP kodları kodcu (Cemre Dağlı) deposundadır; tüm parçalar proje yöneticisi (Sinan Timur) deposunda birleştirilecektir.

---

## Ne Yapar?
Mahalle manavı Ramazan Bey'in müşterilerinin (özellikle mahalledeki aileler ve yaşlılar) telefonla karışıklık yaşamadan kilo fiyatlarını görerek sepete ürün ekleyip eve sipariş vermesini sağlar.
- **500 TL altı siparişlerde 50 TL teslimat ücreti**, 500 TL ve üzerinde **ücretsiz teslimat** hesaplanır.
- Varsayılan yazı boyutu **22px** (büyük) açılır; isteyen kullanıcı üst menüden **`A- Yazıyı Küçült`** ile 17px standart boyuta geçebilir.
- **`Manav Paneli`** yalnızca manav yöneticisinin hesabıyla giriş yapıldığında aktif olur.
- Giriş yapan kullanıcıların **ad, telefon ve adres** bilgileri `sepet.html` sipariş formunda otomatik doldurulur.
- Tüm form `action`, `method`, `name` ve `csrf_token` alanları (ekle, güncelle, `POST` + token ile sil, arama + sayfalama, resim yükleme) kodcunun PHP ve veritabanı yapısıyla birebir uyumludur.

---

## Ekran Görüntüsü
![Yeşil Market Ana Sayfa](ekran-goruntuleri/anasayfa.png)

---

## Kurulum ve Çalıştırma
1. Bu depoyu indirin veya klonlayın:
   ```bash
   git clone https://github.com/ardakcz/yesil-market.git
   ```
2. Arayüzü sunucusuz test etmek için `index.html` dosyasını tarayıcıda açın (veya canlı önizlemeyi kullanın).
3. PHP + MySQL birleştirmesi için `tasarim-ve-entegrasyon-notlari.md` dosyasındaki alan eşleştirmelerini kullanın.

### Statik Önizleme Test Hesapları (`sepet-onizleme.js`)
- **Manav Yöneticisi (`Manav Paneli` açılır):** `ramazan@yesilmarket.com` / `123456`
- **Kayıtlı Müşteri (Sepet bilgileri otomatik dolar):** `ayse@ornek.com` / `123456`
