# Yeşil Market — Tasarımcı → Kodcu/Sinan Birleştirme Notları

Bu depo yalnızca **HTML, CSS ve JS arayüz dosyalarını** içerir (`veritabani.sql` ve PHP dosyaları kodcu deposundan gelecektir). Tüm form alanları kodcunun (`yesil-market-kod-main2.zip`) veritabanı ve PHP yapısıyla birebir uyumlu hazırlanmıştır.

## 1. Birleştirme Sırasında Dikkat Edilecek 3 Nokta
1. **Manav Paneli Görünürlüğü:**
   - Üst menüdeki `<li data-yonetici-link hidden>` öğesi PHP birleştirmede yalnızca `($_SESSION['kullanici_rol'] ?? '') === 'yonetici'` olduğunda basılmalıdır.
2. **Giriş Yapan Kullanıcının Bilgilerini Otomatik Doldurma:**
   - Kodcunun `giris-kayit.php` dosyası şu an oturuma `kullanici_id`, `kullanici_ad`, `kullanici_rol` kaydediyor; buna `kullanici_telefon` (ve varsa `kullanici_adres`) eklendiğinde `sepet.php` içindeki `#ad_soyad`, `#telefon` ve `#adres` alanlarına `value="<?= e(...) ?>"` olarak doğrudan basılabilir.
3. **Varsayılan Büyük Yazı (22px) → Küçültme (`A- Yazıyı Küçült`):**
   - `stil.css` içinde taban punto `22px`, `body.kucuk-yazi` sınıfı `17px` olarak ayarlanmıştır.

## 2. Kodcu PHP Alan Eşleştirmesi
- `index.html` → `index.php`: `q`, `kategori`, `sirala` (`ad_asc`, `fiyat_asc`, `fiyat_desc`), `csrf_token`, `urun_id`, `miktar_kg`, `sepete_ekle`
- `sepet.html` → `sepet.php`: `csrf_token`, `urun_id`, `cikar`, `temizle`, `ad_soyad`, `telefon`, `adres`, `siparis_notu`, `siparis_ver`
- `giris-kayit.html` → `giris-kayit.php`: `eposta`, `sifre`, `giris`, `ad_soyad`, `telefon`, `adres`, `kayit`, `cikis`
- `yonetim.html` → `yonetim.php`: `siparis_id`, `durum`, `durum_guncelle`, `ad`, `kategori`, `kilo_fiyati`, `aciklama`, `resim`, `urun_ekle`, `urun_id`, `aktif`, `fiyat_guncelle`
