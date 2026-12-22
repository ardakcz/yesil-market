# Yeşil Market — Tasarım ve PHP Entegrasyon Rehberi

- **Ders:** İnternet Programcılığı I (2026-2027 Güz)
- **Takım:** Leylak (Başkan: Sinan Timur)
- **Rol ve Sorumlu:** Tasarımcı — Arda Kaçmaz (`222503074`)
- **Bağlantılı Kodcu Görevi:** Cemre Dağlı (*"Tasarımcının kodlarını alıp PHP'ye ve veritabanına enjekte etmek"*)

---

## 1. Tasarım Kararları (Yaşlı ve Aile Dostu Arayüz)
Müşteri dosyasında hedef kitle **"Mahalledeki aileler ve yaşlılar; yazılar büyük olmalı"** olarak belirtilmiştir. Buna göre:
- **Büyük Taban Yazı Boyutu:** `19px` taban punto + üst menüde tek tıkla `22px`'e çıkaran `A+ Yazıyı Büyüt` düğmesi.
- **Büyük Dokunma ve Tıklama Hedefleri:** Tüm düğmeler ve form alanları en az `52px` yüksekliğinde.
- **Yüksek Kontrast (WCAG AAA hedefi):** Koyu yaprak yeşili (`#1b5e20`), koyu mürekkep metin (`#141a14`) ve beyaz kartlar.
- **Net Fiyat ve Teslimat Vurgusu:** Kilo fiyatları kırmızı ve kalın (`45 TL / kg`), 500 TL altı 50 TL teslimat kuralı hem üst bantta hem sepet özetinde belirgin.

---

## 2. Teslim Edilen Arayüz Şablonları

| Dosya | Amaç | PHP Karşılığı Önerisi |
| --- | --- | --- |
| `index.html` | Ürün listesi, kilo seçimi, arama, kategori filtresi, sayfalama | `index.php` |
| `sepet.html` | Oturumdaki sepet tablosu, 500 TL / 50 TL teslimat hesabı, sipariş formu | `sepet.php` |
| `giris-kayit.html` | Müşteri giriş ve yeni kayıt formları | `giris.php` / `kayit.php` |
| `yonetim.html` | Ramazan Bey ürün ekleme (resimli), düzenleme, silme ve sipariş listesi | `yonetim.php` |
| `stil.css` | Ortak tasarım sistemi (tüm sayfalarda tek CSS) | `stil.css` |
| `sepet-onizleme.js` | Sunucusuz canlı tasarım önizlemesi (PHP'ye geçerken kaldırılabilir) | *(Opsiyonel)* |

---

## 3. Kodcu (Cemre) İçin PHP & Güvenlik Eşleştirme Notları

Hafta 14 kontrol listesine göre şablonlara aşağıdaki güvenlik kancaları hazır yerleştirilmiştir:

1. **CSRF Koruması (`POST` + Token):** Tüm silme, sepete ekleme, giriş, kayıt ve ürün ekleme formlarında `<input type="hidden" name="csrf_token" value="CSRF_TOKEN_BURAYA">` alanı hazırdır.
2. **Sepet Oturumu (`$_SESSION`):** Hocanın notu gereği sepet `$_SESSION['sepet']` içinde tutulur; `siparis-ver.php` çalıştığında veritabanına yazılır.
3. **Teslimat Ücreti Formülü (Sunucu Tarafında Doğrulanmalı):**
   ```php
   $teslimatUcreti = ($urunToplam > 0 && $urunToplam < 500) ? 50 : 0;
   $genelToplam = $urunToplam + $teslimatUcreti;
   ```
4. **XSS ve SQLi Koruması:**
   - Tüm veritabanı sorguları `PDO::prepare()` + `execute()` ile çalıştırılmalıdır.
   - HTML içine basılan tüm kullanıcı/ürün verileri `e($deger)` (`htmlspecialchars($deger, ENT_QUOTES, 'UTF-8')`) fonksiyonundan geçirilmelidir.
5. **Şifreler:** `kayit.php` içinde `password_hash($sifre, PASSWORD_DEFAULT)`, `giris.php` içinde `password_verify()` kullanılmalıdır.
6. **Gizli Bilgiler:** Veritabanı bilgileri `ayarlar.php` içinde tutulmalı ve `.gitignore` dosyasına eklenmelidir (`ayarlar.ornek.php` repoda bulunmalıdır).

---

## 4. Önerilen İlişkili Veritabanı Tabloları (JOIN Gereksinimi İçin)
- `kullanicilar (id, ad_soyad, eposta, telefon, sifre_hash, rol, olusturma_tarihi)`
- `urunler (id, ad, kategori, kilo_fiyati, resim_yolu, aktif)`
- `siparisler (id, kullanici_id, ad_soyad, telefon, adres, siparis_notu, urun_toplam, teslimat_ucreti, genel_toplam, durum, tarih)`
- `siparis_kalemleri (id, siparis_id, urun_id, miktar_kg, birim_fiyat)`
  - *İlişki:* `siparisler.kullanici_id -> kullanicilar.id`, `siparis_kalemleri.siparis_id -> siparisler.id`, `siparis_kalemleri.urun_id -> urunler.id`.
