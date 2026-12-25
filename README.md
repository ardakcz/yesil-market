# Yeşil Market — Arayüz ve Tasarım Deposu (Takım Leylak)

- **Ders:** İnternet Programcılığı I (2026-2027 Güz)
- **Tasarımcı:** Arda Kaçmaz (`222503074`)
- **Canlı Arayüz Önizlemesi:** https://ardakcz.github.io/yesil-market/
- **Not:** Bu depo yalnızca **HTML, CSS ve JS arayüz/tasarım** katmanını içerir. Veritabanı ve PHP kodları kodcu (Cemre Dağlı) deposundadır; tüm parçalar proje yöneticisi (Sinan Timur) deposunda birleştirilecektir.

## Tasarım Özellikleri
- **Yaşlı ve Aile Dostu Varsayılan Büyük Yazı:** Sayfa doğrudan **22px** büyük punto ile açılır; isteyen kullanıcı üst menüden **`A- Yazıyı Küçült`** düğmesiyle 17px standart boyuta geçebilir (tercih tüm sayfalarda hatırlanır).
- **Profesyonel, Emojisiz Arayüz:** Üst menüde tek tip çizgisel SVG simgeler, butonlarda (`Ara`, `Sepete Ekle`, `Siparişi Onayla`, `Ürünü Kaydet`) sade ve yüksek kontrastlı metin kullanılmıştır.
- **Manav Paneli Rol Koruması:** `Manav Paneli` menü bağlantısı ve yönetim içeriği yalnızca manav yöneticisinin hesabıyla giriş yapıldığında görünür olur.
- **Otomatik Bilgi Doldurma:** Giriş yapmış kullanıcıların `ad_soyad`, `telefon` ve `adres` bilgileri `sepet.html` sipariş formunda otomatik olarak doldurulur.
- **Kodcu PHP / Veritabanı Alan Uyumu:** Tüm form `action`, `method` ve `name` nitelikleri kodcunun `index.php`, `sepet.php`, `giris-kayit.php` ve `yonetim.php` dosyalarıyla birebir eşlenmiştir (`tasarim-ve-entegrasyon-notlari.md`).

## Statik Önizleme Test Hesapları (`sepet-onizleme.js`)
- **Manav Yöneticisi (`Manav Paneli` açılır):** `ramazan@yesilmarket.com` / `123456`
- **Kayıtlı Müşteri (Sepet bilgileri otomatik dolar):** `ayse@ornek.com` / `123456`
