/**
 * Yeşil Market — İstemci Tarafı Tasarım Önizleme Betiği
 * Tasarımcı: Arda Kaçmaz
 * Not: Bu dosya sadece HTML/CSS şablonlarını PHP sunucusu olmadan tarayıcıda
 * canlı test edebilmek içindir. PHP ($_SESSION) entegrasyonu yapıldığında
 * form gönderimleri doğrudan sunucuya yönlendirilecektir.
 */

(function () {
  const TESLIMAT_ESIGI = 500;
  const TESLIMAT_UCRETI = 50;
  const DEPO_ANAHTARI = 'yesil_market_onizleme_sepet';

  // Varsayılan sepet: Müşteri dosyasındaki örnek (2 kg domates + 1 kg elma = 150 TL + 50 TL = 200 TL)
  const varsayilanSepet = [
    { id: '1', ad: 'Domates', fiyat: 45, kg: 2 },
    { id: '3', ad: 'Elma (Amasya)', fiyat: 60, kg: 1 }
  ];

  function sepetiOku() {
    try {
      const kayit = localStorage.getItem(DEPO_ANAHTARI);
      return kayit ? JSON.parse(kayit) : varsayilanSepet.slice();
    } catch (e) {
      return varsayilanSepet.slice();
    }
  }

  function sepetiKaydet(sepet) {
    try {
      localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(sepet));
    } catch (e) {
      // Sessizce geç
    }
  }

  function rozetGuncelle(sepet) {
    const rozet = document.getElementById('menu-sepet-sayi');
    if (rozet) {
      rozet.textContent = String(sepet.length);
    }
  }

  // Yazı boyutu büyütme (Yaşlı kullanıcılar için erişilebilirlik)
  const buyutBtn = document.getElementById('yazi-buyut-btn');
  if (buyutBtn) {
    buyutBtn.addEventListener('click', function () {
      const aktif = document.body.classList.toggle('buyuk-yazi');
      buyutBtn.setAttribute('aria-pressed', String(aktif));
      buyutBtn.textContent = aktif ? 'A- Normal Yazı' : 'A+ Yazıyı Büyüt';
    });
  }

  // Ana sayfa: Sepete ekleme önizlemesi ve anlık arama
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
        const kg = Number(fd.get('miktar_kg'));

        const sepet = sepetiOku();
        const mevcut = sepet.find(function (u) { return u.id === id; });
        if (mevcut) {
          mevcut.kg += kg;
        } else {
          sepet.push({ id: id, ad: ad, fiyat: fiyat, kg: kg });
        }
        sepetiKaydet(sepet);
        rozetGuncelle(sepet);

        if (bildirim) {
          bildirim.hidden = false;
          bildirim.textContent = kg + ' kg ' + ad + ' sepetinize eklendi. Sepetim sayfasından toplamı görebilirsiniz.';
        }
      });
    });
  }

  // Sepet sayfası: Tabloyu ve 500 TL teslimat kuralını canlı hesapla
  const sepetGovde = document.getElementById('sepet-govde');
  function sepetiCiz() {
    if (!sepetGovde) return;
    const sepet = sepetiOku();
    rozetGuncelle(sepet);

    if (sepet.length === 0) {
      sepetGovde.innerHTML = '<tr><td colspan="5">Sepetiniz şu anda boş. Ürünler sayfasından ekleme yapabilirsiniz.</td></tr>';
    } else {
      sepetGovde.innerHTML = sepet.map(function (u) {
        const ara = u.fiyat * u.kg;
        return (
          '<tr>' +
          '<td><strong>' + u.ad + '</strong></td>' +
          '<td>' + u.fiyat + ' TL/kg</td>' +
          '<td>' + u.kg + ' kg</td>' +
          '<td><strong>' + ara + ' TL</strong></td>' +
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

    if (urunEl) urunEl.textContent = urunToplam + ' TL';
    if (teslimatEl) teslimatEl.textContent = teslimat === 0 ? 'Ücretsiz (0 TL)' : teslimat + ' TL';
    if (genelEl) genelEl.textContent = genel + ' TL';

    if (durumEl) {
      if (urunToplam >= TESLIMAT_ESIGI) {
        durumEl.classList.add('ucretsiz');
        durumEl.innerHTML = '🎉 Tebrikler! 500 TL sınırını aştınız, <strong>teslimat ücretsiz</strong>.';
      } else if (urunToplam === 0) {
        durumEl.classList.remove('ucretsiz');
        durumEl.textContent = '500 TL ve üzeri siparişlerde teslimat ücretsizdir.';
      } else {
        const kalan = TESLIMAT_ESIGI - urunToplam;
        durumEl.classList.remove('ucretsiz');
        durumEl.innerHTML = 'Ücretsiz teslimat için sepetinize <strong>' + kalan + ' TL</strong> daha ürün ekleyebilirsiniz.';
      }
    }
  }

  if (sepetGovde) {
    sepetiCiz();
    sepetGovde.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-sil-id]');
      if (!btn) return;
      const silId = btn.getAttribute('data-sil-id');
      const yeniSepet = sepetiOku().filter(function (u) { return u.id !== silId; });
      sepetiKaydet(yeniSepet);
      sepetiCiz();
    });
  } else {
    rozetGuncelle(sepetiOku());
  }
})();
