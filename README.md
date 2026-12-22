# Yeşil Market — Mahalle Manavı Online Sipariş Uygulaması (Takım Leylek)

- **Ders:** İnternet Programcılığı I (2026-2027 Güz)
- **Öğrenci & Rol:** Arda Kaçmaz (`222503074`) — Tasarımcı (Yaşlı/aile dostu büyük puntolu arayüz + PHP entegrasyon şablonları)
- **Canlı Arayüz Önizlemesi (GitHub Pages):** https://ardakcz.github.io/yesil-market/

## Ne Yapar?
Mahalle manavı Ramazan Bey'in müşterilerinin (özellikle mahalledeki aileler ve yaşlılar) telefonla karışıklık yaşamadan kilo fiyatlarını görerek sepete ürün ekleyip eve sipariş vermesini sağlar. **500 TL altı siparişlerde otomatik 50 TL teslimat ücreti**, 500 TL ve üzerinde **ücretsiz teslimat** hesaplanır.

## Hafta 14 Proje Kontrol Listesi
1. **Canlı Önizleme:** GitHub Pages üzerinden erişilebilir (`index.html`, `sepet.html`, `giris-kayit.html`, `yonetim.html`).
2. **Kayıt, Giriş, Çıkış:** `giris-kayit.html` + `password_hash` / `password_verify` entegrasyonuna hazır yapı.
3. **İlişkili Tablolar ve JOIN:** `veritabani.sql` içinde 4 ilişkili tablo (`kullanicilar`, `urunler`, `siparisler`, `siparis_kalemleri`).
4. **CRUD (Silme POST + Token):** `yonetim.html` içinde ürün ekle, düzenle ve `POST` + `csrf_token` ile silme formları.
5. **Arama, Filtre, Sayfalama ve Resim Yükleme:** `index.html`'de arama/kategori/sıralama + sayfalama; `yonetim.html`'de resim yükleme (`multipart/form-data`).
6. **Güvenlik (`prepare`, `e()`, CSRF):** `fonksiyonlar.php` içinde `e()` XSS kaçışı, `csrf_token()` / `csrf_dogrula()` ve sunucu tarafı `teslimat_hesapla()`.
7. **Depoda Şifre Yok:** `ayarlar.php` `.gitignore`'dadır; yalnızca şifresiz `ayarlar.ornek.php` ve `veritabani.sql` depodadır.

## Kurulum
1. `veritabani.sql` dosyasını phpMyAdmin üzerinden içe aktarın.
2. `ayarlar.ornek.php` dosyasını `ayarlar.php` olarak kopyalayıp yerel veritabanı bilgilerinizi girin.
3. Arayüzü sunucusuz test etmek için doğrudan `index.html` dosyasını tarayıcıda açabilirsiniz (`sepet-onizleme.js` ile 500 TL / 50 TL teslimat hesabı canlı çalışır).
