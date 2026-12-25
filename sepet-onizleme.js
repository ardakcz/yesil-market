/**
 * Yeşil Market — Arayüz Etkileşim ve Önizleme Betiği
 * Tasarımcı: Arda Kaçmaz (Takım: Leylak)
 * Özellikler:
 * - Varsayılan büyük yazı (22px); üst menüden "A- Yazıyı Küçült" ile 17px'e düşürme
 * - Manav Paneli bağlantısını yalnızca yönetici hesabıyla girişte gösterme
 * - Giriş yapmış kullanıcının ad, telefon ve adresini sepet formunda otomatik doldurma
 * - Sepet + 500 TL altı 50 TL teslimat hesabı ve ürün arama/filtreleme önizlemesi
 */

(function () {
  const TESLIMAT_ESIGI = 500;
  const TESLIMAT_UCRETI = 50;
  const SEPET_KEY = 'yesil_market_sepet_v2';
  const YAZI_KEY = 'yesil_market_kucuk_yazi';
  const KULLANICILAR_KEY = 'yesil_market_kullanicilar_v2';
  const AKTIF_KULLANICI_KEY = 'yesil_market_aktif_kullanici_v2';

  const varsayilanSepet = [
    { id: '1', ad: 'Domates', fiyat: 45, kg: 2 },
    { id: '3', ad: 'Elma (Amasya)', fiyat: 60, kg: 1 }
  ];

  // Statik önizleme test hesapları (PHP birleştirmede yerini veritabanı alır)
  const varsayilanKullanicilar = [
    {
      ad_soyad: 'Ramazan Bey',
      eposta: 'ramazan@yesilmarket.com',
      telefon: '0532 100 00 00',
      adres: 'Çınar Mah. Manav Cad. No:1',
      sifre: '123456',
      rol: 'yonetici'
    },
    {
      ad_soyad: 'Ayşe Yılmaz',
      eposta: 'ayse@ornek.com',
      telefon: '0533 222 33 44',
      adres: 'Çınar Mah. 4. Sokak No:12 Daire:3',
      sifre: '123456',
      rol: 'musteri'
    }
  ];

  function tl(sayi) {
    return Number(sayi).toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' TL';
  }

  function oku(key, varsayilan) {
    try {
      const veri = localStorage.getItem(key);
      return veri ? JSON.parse(veri) : varsayilan;
    } catch (e) {
      return varsayilan;
    }
  }

  function kaydet(key, deger) {
    try {
      localStorage.setItem(key, JSON.stringify(deger));
    } catch (e) {}
  }

  function kullanicilariOku() {
    const kayitli = oku(KULLANICILAR_KEY, null);
    if (Array.isArray(kayitli) && kayitli.length > 0) return kayitli;
    kaydet(KULLANICILAR_KEY, varsayilanKullanicilar);
    return varsayilanKullanicilar.slice();
  }

  function aktifKullaniciOku() {
    return oku(AKTIF_KULLANICI_KEY, null);
  }

  function sepetiOku() {
    return oku(SEPET_KEY, varsayilanSepet.slice());
  }

  function rozetGuncelle(sepet) {
    const rozet = document.getElementById('menu-sepet-sayi');
    if (rozet) rozet.textContent = String(sepet.length);
  }

  // 1. Varsayılan BÜYÜK Yazı -> Sonradan Küçültme
  const yaziBtn = document.getElementById('yazi-boyut-btn');
  let kucukYazi = false;
  try { kucukYazi = localStorage.getItem(YAZI_KEY) === '1'; } catch (e) {}

  function yaziModuUygula() {
    document.body.classList.toggle('kucuk-yazi', kucukYazi);
    if (yaziBtn) {
      yaziBtn.setAttribute('aria-pressed', String(kucukYazi));
      yaziBtn.textContent = kucukYazi ? 'A+ Yazıyı Büyüt' : 'A- Yazıyı Küçült';
    }
  }
  yaziModuUygula();
  if (yaziBtn) {
    yaziBtn.addEventListener('click', function () {
      kucukYazi = !kucukYazi;
      try { localStorage.setItem(YAZI_KEY, kucukYazi ? '1' : '0'); } catch (e) {}
      yaziModuUygula();
    });
  }

  // 2. Oturum & Manav Paneli Görünürlük Kontrolü
  function oturumArayuzunuGuncelle() {
    const kullanici = aktifKullaniciOku();
    const yoneticiMi = Boolean(kullanici && kullanici.rol === 'yonetici');

    document.querySelectorAll('[data-yonetici-link]').forEach(function (el) {
      el.hidden = !yoneticiMi;
    });

    const hesapEtiket = document.getElementById('menu-hesap-etiket');
    if (hesapEtiket) {
      hesapEtiket.textContent = kullanici ? kullanici.ad_soyad : 'Giriş / Kayıt';
    }

    // Yönetim sayfası koruması
    const yonetimUyari = document.getElementById('yonetim-yetki-uyari');
    const yonetimIcerik = document.getElementById('yonetim-icerik');
    if (yonetimUyari && yonetimIcerik) {
      yonetimUyari.hidden = yoneticiMi;
      yonetimIcerik.hidden = !yoneticiMi;
    }

    // Giriş / Kayıt sayfası oturum görünümü
    const acikPanel = document.getElementById('oturum-acik-panel');
    const formlar = document.getElementById('giris-kayit-formlari');
    if (acikPanel && formlar) {
      if (kullanici) {
        acikPanel.hidden = false;
        formlar.hidden = true;
        const adEl = document.getElementById('oturum-ad');
        const detayEl = document.getElementById('oturum-detay');
        if (adEl) adEl.textContent = kullanici.ad_soyad;
        if (detayEl) {
          detayEl.textContent = (kullanici.rol === 'yonetici' ? 'Manav Yöneticisi' : 'Müşteri Hesabı') +
            ' · ' + kullanici.eposta + (kullanici.telefon ? ' · ' + kullanici.telefon : '');
        }
      } else {
        acikPanel.hidden = true;
        formlar.hidden = false;
      }
    }

    // Sepet sayfasında giriş yapmış kullanıcının bilgilerini otomatik doldur
    const adInput = document.getElementById('ad_soyad');
    const telInput = document.getElementById('telefon');
    const adresInput = document.getElementById('adres');
    if (kullanici && adInput && telInput && adresInput) {
      if (!adInput.value) adInput.value = kullanici.ad_soyad || '';
      if (!telInput.value) telInput.value = kullanici.telefon || '';
      if (!adresInput.value) adresInput.value = kullanici.adres || '';
    }
  }

  oturumArayuzunuGuncelle();

  // 3. Giriş, Kayıt ve Çıkış Önizleme İşlemleri
  const hesapBildirim = document.getElementById('hesap-bildirim');
  function hesapMesaj(metin) {
    if (!hesapBildirim) return;
    hesapBildirim.hidden = false;
    hesapBildirim.textContent = metin;
  }

  const girisFormu = document.getElementById('giris-formu');
  if (girisFormu) {
    girisFormu.addEventListener('submit', function (e) {
      e.preventDefault();
      const fd = new FormData(girisFormu);
      const eposta = String(fd.get('eposta') || '').trim().toLowerCase();
      const sifre = String(fd.get('sifre') || '');
      const bulunan = kullanicilariOku().find(function (k) {
        return k.eposta.toLowerCase() === eposta && k.sifre === sifre;
      });
      if (!bulunan) {
        hesapMesaj('E-posta veya şifre hatalı.');
        return;
      }
      kaydet(AKTIF_KULLANICI_KEY, bulunan);
      oturumArayuzunuGuncelle();
      hesapMesaj('Hoş geldiniz, ' + bulunan.ad_soyad + '. Bilgileriniz sepet ekranında otomatik doldurulacaktır.');
    });
  }

  const kayitFormu = document.getElementById('kayit-formu');
  if (kayitFormu) {
    kayitFormu.addEventListener('submit', function (e) {
      e.preventDefault();
      const fd = new FormData(kayitFormu);
      const yeni = {
        ad_soyad: String(fd.get('ad_soyad') || '').trim(),
        eposta: String(fd.get('eposta') || '').trim().toLowerCase(),
        telefon: String(fd.get('telefon') || '').trim(),
        adres: String(fd.get('adres') || '').trim(),
        sifre: String(fd.get('sifre') || ''),
        rol: 'musteri'
      };
      const liste = kullanicilariOku();
      if (liste.some(function (k) { return k.eposta.toLowerCase() === yeni.eposta; })) {
        hesapMesaj('Bu e-posta adresi zaten kayıtlı.');
        return;
      }
      liste.push(yeni);
      kaydet(KULLANICILAR_KEY, liste);
      kaydet(AKTIF_KULLANICI_KEY, yeni);
      oturumArayuzunuGuncelle();
      hesapMesaj('Kaydınız oluşturuldu ve giriş yapıldı, ' + yeni.ad_soyad + '.');
    });
  }

  const cikisFormu = document.getElementById('cikis-formu');
  if (cikisFormu) {
    cikisFormu.addEventListener('submit', function (e) {
      e.preventDefault();
      try { localStorage.removeItem(AKTIF_KULLANICI_KEY); } catch (err) {}
      oturumArayuzunuGuncelle();
      hesapMesaj('Çıkış yapıldı.');
    });
  }

  // 4. Ana Sayfa: Arama / Kategori / Sıralama ve Sepete Ekleme
  const filtreFormu = document.getElementById('filtre-formu');
  const urunListesi = document.getElementById('urun-listesi');
  if (filtreFormu && urunListesi) {
    function filtrele() {
      const q = (document.getElementById('q').value || '').trim().toLowerCase();
      const kat = document.getElementById('kategori').value;
      const sirala = document.getElementById('sirala').value;
      const kartlar = Array.from(urunListesi.querySelectorAll('.urun-karti'));

      kartlar.forEach(function (k) {
        const ad = (k.getAttribute('data-ad') || '').toLowerCase();
        const kKat = k.getAttribute('data-kategori') || '';
        const eslesir = (!q || ad.includes(q)) && (!kat || kKat === kat);
        k.hidden = !eslesir;
      });

      kartlar.sort(function (a, b) {
        if (sirala === 'fiyat_asc') return Number(a.dataset.fiyat) - Number(b.dataset.fiyat);
        if (sirala === 'fiyat_desc') return Number(b.dataset.fiyat) - Number(a.dataset.fiyat);
        return (a.dataset.ad || '').localeCompare(b.dataset.ad || '', 'tr');
      }).forEach(function (k) { urunListesi.appendChild(k); });
    }
    filtreFormu.addEventListener('submit', function (e) { e.preventDefault(); filtrele(); });
    document.getElementById('kategori').addEventListener('change', filtrele);
    document.getElementById('sirala').addEventListener('change', filtrele);
  }

  const sepetFormlari = document.querySelectorAll('.sepet-formu');
  const bildirim = document.getElementById('onizleme-bildirim');
  if (sepetFormlari.length > 0) {
    sepetFormlari.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const fd = new FormData(form);
        const id = String(fd.get('urun_id'));
        const ad = String(fd.get('urun_ad'));
        const fiyat = Number(fd.get('birim_fiyat'));
        const kg = Number(String(fd.get('miktar_kg')).replace(',', '.'));
        if (!(kg > 0)) return;

        const sepet = sepetiOku();
        const mevcut = sepet.find(function (u) { return u.id === id; });
        if (mevcut) mevcut.kg = Number((mevcut.kg + kg).toFixed(2));
        else sepet.push({ id: id, ad: ad, fiyat: fiyat, kg: kg });
        kaydet(SEPET_KEY, sepet);
        rozetGuncelle(sepet);

        if (bildirim) {
          bildirim.hidden = false;
          bildirim.textContent = kg + ' kg ' + ad + ' sepetinize eklendi.';
        }
      });
    });
  }

  // 5. Sepet Sayfası: Canlı Tablo ve 500 TL / 50 TL Teslimat Hesabı
  const sepetGovde = document.getElementById('sepet-govde');
  function sepetiCiz() {
    if (!sepetGovde) return;
    const sepet = sepetiOku();
    rozetGuncelle(sepet);

    if (sepet.length === 0) {
      sepetGovde.innerHTML = '<tr><td colspan="5">Sepetinizde ürün bulunmuyor. Ürünler sayfasından ekleme yapabilirsiniz.</td></tr>';
    } else {
      sepetGovde.innerHTML = sepet.map(function (u) {
        const ara = u.fiyat * u.kg;
        return (
          '<tr>' +
          '<td><strong>' + u.ad + '</strong></td>' +
          '<td>' + tl(u.fiyat).replace(' TL', ' TL/kg') + '</td>' +
          '<td>' + u.kg.toLocaleString('tr-TR', { minimumFractionDigits: 1 }) + ' kg</td>' +
          '<td><strong>' + tl(ara) + '</strong></td>' +
          '<td><button type="button" class="btn btn-tehlike" data-sil-id="' + u.id + '">Çıkar</button></td>' +
          '</tr>'
        );
      }).join('');
    }

    const urunToplam = sepet.reduce(function (t, u) { return t + u.fiyat * u.kg; }, 0);
    const teslimat = urunToplam > 0 && urunToplam < TESLIMAT_ESIGI ? TESLIMAT_UCRETI : 0;
    const genel = urunToplam + teslimat;

    const urunEl = document.getElementById('urun-toplam');
    const teslimatEl = document.getElementById('teslimat-ucreti');
    const genelEl = document.getElementById('genel-toplam');
    const durumEl = document.getElementById('teslimat-durum');

    if (urunEl) urunEl.textContent = tl(urunToplam);
    if (teslimatEl) teslimatEl.textContent = teslimat === 0 ? 'Ücretsiz (0,00 TL)' : tl(teslimat);
    if (genelEl) genelEl.textContent = tl(genel);

    if (durumEl) {
      if (urunToplam >= TESLIMAT_ESIGI) {
        durumEl.classList.add('ucretsiz');
        durumEl.innerHTML = '500 TL sınırını aştınız, <strong>teslimat ücretsizdir</strong>.';
      } else if (urunToplam === 0) {
        durumEl.classList.remove('ucretsiz');
        durumEl.textContent = '500 TL ve üzeri siparişlerde teslimat ücretsizdir.';
      } else {
        durumEl.classList.remove('ucretsiz');
        durumEl.innerHTML = 'Ücretsiz teslimat için sepetinize <strong>' + tl(TESLIMAT_ESIGI - urunToplam) + '</strong> daha ürün ekleyebilirsiniz.';
      }
    }
  }

  if (sepetGovde) {
    sepetiCiz();
    sepetGovde.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-sil-id]');
      if (!btn) return;
      const silId = btn.getAttribute('data-sil-id');
      kaydet(SEPET_KEY, sepetiOku().filter(function (u) { return u.id !== silId; }));
      sepetiCiz();
    });

    const temizleForm = document.getElementById('sepet-temizle-form');
    if (temizleForm) {
      temizleForm.addEventListener('submit', function (e) {
        e.preventDefault();
        kaydet(SEPET_KEY, []);
        sepetiCiz();
      });
    }

    const siparisForm = document.getElementById('siparis-formu');
    const sepetBildirim = document.getElementById('sepet-bildirim');
    if (siparisForm) {
      siparisForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (sepetiOku().length === 0) return;
        kaydet(SEPET_KEY, []);
        sepetiCiz();
        if (sepetBildirim) {
          sepetBildirim.hidden = false;
          sepetBildirim.textContent = 'Siparişiniz alındı. Teşekkür ederiz.';
        }
      });
    }
  } else {
    rozetGuncelle(sepetiOku());
  }
})();
