-- Yeşil Market (Mahalle Manavı) İlişkili Veritabanı Şeması (Şifresiz Dışa Aktarım)
CREATE DATABASE IF NOT EXISTS yesil_market CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci;
USE yesil_market;

CREATE TABLE kullanicilar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ad_soyad VARCHAR(120) NOT NULL,
  eposta VARCHAR(150) NOT NULL UNIQUE,
  telefon VARCHAR(25) NOT NULL,
  sifre_hash VARCHAR(255) NOT NULL,
  rol ENUM('musteri','yonetici') DEFAULT 'musteri',
  olusturma_tarihi TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE urunler (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ad VARCHAR(120) NOT NULL,
  kategori ENUM('sebze','meyve','yesillik') NOT NULL,
  kilo_fiyati DECIMAL(10,2) NOT NULL,
  aciklama VARCHAR(255) DEFAULT '',
  resim_yolu VARCHAR(255) DEFAULT '',
  aktif TINYINT(1) DEFAULT 1
);

CREATE TABLE siparisler (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kullanici_id INT NULL,
  ad_soyad VARCHAR(120) NOT NULL,
  telefon VARCHAR(25) NOT NULL,
  adres TEXT NOT NULL,
  siparis_notu VARCHAR(255) DEFAULT '',
  urun_toplam DECIMAL(10,2) NOT NULL,
  teslimat_ucreti DECIMAL(10,2) NOT NULL,
  genel_toplam DECIMAL(10,2) NOT NULL,
  durum ENUM('hazirlaniyor','yolda','teslim_edildi') DEFAULT 'hazirlaniyor',
  olusturma_tarihi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (kullanici_id) REFERENCES kullanicilar(id) ON DELETE SET NULL
);

CREATE TABLE siparis_kalemleri (
  id INT AUTO_INCREMENT PRIMARY KEY,
  siparis_id INT NOT NULL,
  urun_id INT NOT NULL,
  miktar_kg DECIMAL(6,2) NOT NULL,
  birim_fiyat DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (siparis_id) REFERENCES siparisler(id) ON DELETE CASCADE,
  FOREIGN KEY (urun_id) REFERENCES urunler(id) ON DELETE RESTRICT
);

INSERT INTO urunler (ad, kategori, kilo_fiyati, aciklama) VALUES
('Domates', 'sebze', 45.00, 'Sulu, kokulu günlük tarla domatesi.'),
('Salatalık', 'sebze', 35.00, 'İnce kabuklu, taze çıtır salatalık.'),
('Elma (Amasya)', 'meyve', 60.00, 'Kıtır kıtır, mis kokulu Amasya elması.'),
('Patates', 'sebze', 25.00, 'Kızartmalık ve yemeklik sarı patates.'),
('Portakal (Finike)', 'meyve', 48.00, 'Bol sulu, sıkmalık ve sofralık portakal.'),
('Ispanak', 'yesillik', 40.00, 'Sabah halden gelen taze, temiz ıspanak.');
