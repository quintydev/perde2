/* Özdemir Perde — ortak içerik ve davranışlar.
   Metinleri, telefonu, e-postayı ve fotoğrafları buradan değiştirebilirsiniz. */
(() => {
  const TEL = '0536 623 23 10', TEL_RAW = '+905366232310', WA_NO = '905366232310';
  const MAIL = 'info@ozdemirperde.com';
  const ADDR = 'Yeniyol Mah. Eskisaray Sok. No: 3/C, Çorum';
  const LOGO = 'assets/logo.jpg';
  const wa = t => 'https://wa.me/' + WA_NO + '?text=' + encodeURIComponent(t);
  const WA_GEN = wa('Merhaba, perde modelleriniz hakkında bilgi ve teklif almak istiyorum.');
  const DESIGNS = ['Sahne', 'Keten', 'Atölye', 'Plise', 'Tül', 'Zebra', 'Terrakota', 'Jalüzi', 'Pencere', 'Mermer'];

  const HERO = {
    eyebrow: 'Çorum’un Güvenilir Perde Mağazası',
    title: 'Evinize Değer Katan <em>Perde Tasarımları</em>',
    lead: 'Özdemir Perde olarak yılların verdiği tecrübe ile Çorum’da modern ve klasik perde çözümleri sunuyoruz. Keten fon perde, tül perde, plise perde, zebra perde, stor perde, jalüzi perde ve daha birçok modeli ölçünüze özel üretiyor, profesyonel montaj hizmetimizle yaşam alanlarınıza estetik katıyoruz. Türkiye’nin 81 iline güvenli kargo imkanıyla kaliteli perdeyi herkesle buluşturuyoruz.',
    slogan: 'Kaliteyi Evinize Taşıyoruz'
  };

  // img: 'assets/foto/keten.jpg' gibi bir yol verirseniz çizim yerine fotoğraf gösterilir.
  const PRODUCTS = [
    { n: 'Keten Fon Perdeler', f: 'drape keten', d: 'Doğal keten dokusu, kaliteli kumaşı ve modern görünümüyle salon ve oturma odalarına şıklık kazandıran özel üretim fon perdeler.' },
    { n: 'Tül Perdeler', f: 'tul', d: 'Modern desenleri ve kaliteli dokusuyla ışığı en doğru şekilde dağıtan özel tasarım tül perdeler.' },
    { n: 'Plise Perdeler', f: 'plise', d: 'Cam balkon, mutfak, ofis ve pimapen camlar için ölçüye özel üretilen kullanışlı plise perde sistemleri.' },
    { n: 'Zebra Perdeler', f: 'zebra', d: 'Gündüz ve gece kullanımına uygun, modern yaşam alanları için pratik perde sistemleri.' },
    { n: 'Stor Perdeler', f: 'stor', d: 'Minimal tasarım sevenler için sade, kullanışlı ve uzun ömürlü stor perde modelleri.' },
    { n: 'Jalüzi Perdeler', f: 'jaluzi', d: 'Alüminyum ve ahşap seçenekleriyle ofis ve evler için şık güneş kontrolü sağlayan perde sistemleri.' },
    { n: 'Fon Perdeler', f: 'drape fon', d: 'Salon, yatak odası ve yaşam alanları için onlarca renk ve kumaş seçeneğiyle özel dikim fon perdeler.' },
    { n: 'Çelik Zırh Tül', f: 'zirh', d: 'Dayanıklı örgü yapısı sayesinde uzun ömürlü kullanım sunan, modern görünümü ve özel dokusuyla öne çıkan yeni nesil tül perde modeli.' }
  ];
  const PRICE = 'Teklif Alınız';

  const WHY = [
    { t: '20+ Yıllık Tecrübe', d: 'Yılların birikimiyle her mekâna doğru perdeyi öneriyoruz.', i: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8L3.5 9.2l5.9-.9z' },
    { t: 'Ölçüye Özel Üretim', d: 'Her perde, pencerenizin ölçüsüne göre özel olarak hazırlanır.', i: 'M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2' },
    { t: 'Profesyonel Montaj', d: 'Deneyimli ekibimiz perdelerinizi özenle yerine takar.', i: 'M14.5 5.5a4 4 0 004 4l-9.800 9.800a2 2 0 01-3-3zM14.500 5.500l3-3M18.500 9.500l3-3' },
    { t: 'Kaliteli Kumaş Garantisi', d: 'Dokusu ve rengi kalıcı, uzun ömürlü kumaşlar kullanıyoruz.', i: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5' },
    { t: 'Uygun Fiyat Politikası', d: 'Kaliteden ödün vermeden bütçenize uygun çözümler.', i: 'M3 12V4h8l10 10-8 8zM7.5 8a.5.5 0 100-1 .5.5 0 000 1z' },
    { t: 'Türkiye’nin 81 İline Kargo', d: 'Türkiye’nin her yerine güvenli kargo ile gönderim.', i: 'M2 6h11v10H2zM13 9h5l3 3v4h-8zM6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z' },
    { t: 'Ücretsiz Keşif (Çorum Merkez)', d: 'Çorum merkezde yerinde ölçü ve keşif ücretsizdir.', i: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.800 7 11 7 11zM12 12.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z' },
    { t: 'Satış Sonrası Destek', d: 'Satıştan sonra da her sorunuzda yanınızdayız.', i: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5' }
  ];
  const STATS = [{ n: 20, s: '+', l: 'Yıllık Tecrübe' }, { n: 81, s: '', l: 'İle Kargo' }, { n: 8, s: '', l: 'Ürün Kategorisi' }];

  const GALLERY = [
    { t: 'Modern Salon Perdesi', f: 'drape salon' }, { t: 'Keten Fon Perde', f: 'drape keten' },
    { t: 'Çelik Zırh Tül', f: 'zirh' }, { t: 'Plise Perde', f: 'plise' }, { t: 'Zebra Perde', f: 'zebra' },
    { t: 'Stor Perde', f: 'stor' }, { t: 'Jalüzi Perde', f: 'jaluzi' }, { t: 'Çocuk Odası Perdesi', f: 'drape cocuk' }
  ];

  const ABOUT = 'Özdemir Perde, Çorum’da perde sektöründe kaliteli ürün ve müşteri memnuniyetini ön planda tutarak hizmet vermektedir. Her yaşam alanına uygun perde çözümleri sunan firmamız; ev, ofis, otel, okul ve kurumsal projelerde ölçüye özel üretim yapmaktadır. Geniş ürün yelpazemiz, deneyimli ekibimiz ve profesyonel montaj hizmetimiz sayesinde müşterilerimize güvenilir ve uzun ömürlü çözümler sunuyoruz.';
  const KEYWORDS = ['Çorum Perde', 'Özdemir Perde', 'Keten Fon Perde', 'Tül Perde', 'Çelik Zırh Tül', 'Plise Perde', 'Zebra Perde', 'Stor Perde', 'Jalüzi Perde', 'Fon Perde', 'Çorum Plise Perde', 'Çorum Stor Perde', 'Çorum Zebra Perde', 'Perde Modelleri', 'Ölçüye Özel Perde', '81 İle Perde Kargo'];
  const LINKS = [['urunler', 'Ürünler'], ['neden', 'Neden Biz'], ['galeri', 'Galeri'], ['hakkimizda', 'Hakkımızda'], ['iletisim', 'İletişim']];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fab = f => `<div class="fab ${f.split(' ').map(c => 'fab-' + c).join(' ')}"><i></i><i></i></div>`;
  const vis = o => o.img ? `<img src="${o.img}" alt="${o.n || o.t}" loading="lazy">` : fab(o.f);
  const head = (e, h, p) => `<header class="sec-head rv"><span class="eyebrow">${e}</span><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</header>`;
  const pad = n => String(n).padStart(2, '0');
  window.OZDEMIR = { fab, PRODUCTS, wa };

  /* ----- hero metinleri ----- */
  $$('[data-t]').forEach(el => el.innerHTML = HERO[el.dataset.t]);
  $$('[data-cta]').forEach(el => el.innerHTML = `<a class="btn" href="#urunler">Modelleri İncele</a><a class="btn ghost" href="${WA_GEN}" target="_blank" rel="noopener">WhatsApp’tan Teklif Al</a>`);
  $$('[data-marquee]').forEach(el => {
    const items = PRODUCTS.map(p => `<span>${p.n}</span><span>✦</span>`).join('');
    el.classList.add('marquee'); el.innerHTML = `<div>${items}</div><div aria-hidden="true">${items}</div>`;
  });

  /* ----- menü ----- */
  const nav = document.createElement('header');
  nav.className = 'nav';
  nav.innerHTML = `<a class="brand" href="#top"><img src="${LOGO}" alt="Özdemir Perde logosu"><span>Özdemir <b>Perde</b></span></a>
    <nav>${LINKS.map(l => `<a href="#${l[0]}">${l[1]}</a>`).join('')}</nav>
    <a class="btn nav-cta" href="${WA_GEN}" target="_blank" rel="noopener">Teklif Al</a>
    <button class="burger" aria-label="Menü"><span></span></button>`;
  document.body.prepend(nav);
  $('.burger', nav).onclick = () => nav.classList.toggle('open');
  $$('nav a', nav).forEach(a => a.onclick = () => nav.classList.remove('open'));

  /* ----- bölümler ----- */
  const S = {
    products: () => `<section id="urunler" class="sec sec-products"><div class="wrap">
      ${head('Koleksiyon', 'Ürün Kategorileri', 'Her pencereye, her zevke uygun; ölçünüze özel üretilen perde modelleri.')}
      <div class="p-grid">${PRODUCTS.map((p, i) => `<article class="p-card rv" style="--i:${i % 4}">${vis(p)}
        <div class="p-body"><span class="p-no">${pad(i + 1)}</span><h3>${p.n}</h3><p>${p.d}</p>
        <div class="p-foot"><span class="p-price">${PRICE}</span><a class="p-link" href="${wa('Merhaba, ' + p.n + ' için teklif almak istiyorum.')}" target="_blank" rel="noopener">Teklif Al →</a></div></div></article>`).join('')}</div>
    </div></section>`,
    why: () => `<section id="neden" class="sec sec-why"><div class="wrap">
      ${head('Neden Biz', 'Neden Özdemir Perde?', 'Ölçüden montaja, kumaştan kargoya her adımda yanınızdayız.')}
      <div class="stats rv">${STATS.map(s => `<div class="stat"><b data-count="${s.n}" data-suf="${s.s}">${s.n}${s.s}</b><span>${s.l}</span></div>`).join('')}</div>
      <div class="w-grid">${WHY.map((w, i) => `<div class="w-item rv" style="--i:${i % 4}"><span class="w-ico"><svg viewBox="0 0 24 24"><path d="${w.i}"/></svg></span><h3>${w.t}</h3><p>${w.d}</p></div>`).join('')}</div>
    </div></section>`,
    gallery: () => `<section id="galeri" class="sec sec-gallery"><div class="wrap">
      ${head('Galeri', 'Uygulamalarımızdan', 'Farklı mekânlar için hazırladığımız perde uygulamalarından örnekler.')}
      <div class="g-grid">${GALLERY.map((g, i) => `<figure class="g-item rv" style="--i:${i % 4}">${vis(g)}<figcaption>${g.t}</figcaption></figure>`).join('')}</div>
    </div></section>`,
    about: () => `<section id="hakkimizda" class="sec sec-about"><div class="wrap">
      ${head('Hakkımızda', 'Çorum’da Kalitenin Adresi')}
      <div class="about"><div class="about-media rv"><img src="${LOGO}" alt="Özdemir Perde" loading="lazy"></div>
      <div class="about-text rv" style="--i:1"><p>${ABOUT}</p><ul class="about-tags">${['Ev', 'Ofis', 'Otel', 'Okul', 'Kurumsal Projeler'].map(t => `<li>${t}</li>`).join('')}</ul></div></div>
    </div></section>`,
    contact: () => `<section id="iletisim" class="sec sec-contact"><div class="wrap">
      ${head('İletişim', 'Ücretsiz Teklif Alın', 'Ölçünüzü paylaşın, size en uygun perdeyi birlikte seçelim.')}
      <div class="c-grid"><ul class="c-info rv">
        <li><small>Firma</small><span>Özdemir Perde</span></li>
        <li><small>Adres</small><span>${ADDR}</span></li>
        <li><small>Telefon</small><a href="tel:${TEL_RAW}">${TEL}</a></li>
        <li><small>WhatsApp</small><a href="${WA_GEN}" target="_blank" rel="noopener">${TEL}</a></li>
        <li><small>E-posta</small><a href="mailto:${MAIL}">${MAIL}</a></li></ul>
      <form class="c-form rv" style="--i:1">
        <label>Adınız Soyadınız<input name="ad" required autocomplete="name"></label>
        <label>Telefon<input name="tel" type="tel" autocomplete="tel"></label>
        <label>İlgilendiğiniz Ürün<select name="urun">${PRODUCTS.map(p => `<option>${p.n}</option>`).join('')}</select></label>
        <label>Mesajınız<textarea name="mesaj" rows="3" placeholder="Pencere ölçüsü, oda, renk tercihi…"></textarea></label>
        <button class="btn" type="submit">WhatsApp ile Gönder</button></form></div>
    </div></section>`
  };
  const order = (document.body.dataset.order || 'products,why,gallery,about,contact').split(',');
  const main = $('#site');
  main.innerHTML = order.map(k => S[k]()).join('');
  main.insertAdjacentHTML('afterend', `<footer class="foot"><div class="wrap">
    <div class="foot-top"><div class="foot-brand"><img src="${LOGO}" alt="Özdemir Perde logosu" loading="lazy"><div><strong>Özdemir Perde</strong><span>${HERO.slogan}</span></div></div>
    <nav>${LINKS.map(l => `<a href="#${l[0]}">${l[1]}</a>`).join('')}</nav>
    <div><a href="tel:${TEL_RAW}">${TEL}</a><br>${ADDR}</div></div>
    <ul class="foot-tags">${KEYWORDS.map(k => `<li>${k}</li>`).join('')}</ul>
    <div class="foot-bot">© ${new Date().getFullYear()} Özdemir Perde · Çorum · Tüm hakları saklıdır.</div></div></footer>
    <a class="wa-fab" href="${WA_GEN}" target="_blank" rel="noopener" aria-label="WhatsApp ile yazın"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.600 15.100L2 22l5-1.300A10 10 0 1012 2zm5.800 14.200c-.200.700-1.400 1.300-2 1.400-.500.100-1.200.100-1.900-.100-1.700-.500-3.900-1.700-5.700-4.700-.900-1.500-1-2.600-.600-3.500.300-.700.800-1 1.100-1h.700c.200 0 .500 0 .700.600l.900 2.100c.100.200.100.400 0 .600l-.700 1c-.100.200-.200.400 0 .700.700 1.200 1.700 2.100 3 2.700.300.100.500.100.700-.100l.900-1.100c.200-.300.400-.200.700-.100l2 1c.300.100.400.200.500.300 0 .100 0 .600-.300 1.200z"/></svg></a>`);

  /* ----- teklif formu → WhatsApp ----- */
  $('.c-form').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    window.open(wa(`Merhaba, ben ${f.get('ad')}.\nÜrün: ${f.get('urun')}\n${f.get('tel') ? 'Telefon: ' + f.get('tel') + '\n' : ''}${f.get('mesaj') || ''}`), '_blank', 'noopener');
  });

  /* ----- tasarım gezgini (yalnızca öneri aşaması için) ----- */
  const n = +document.body.dataset.design;
  if (n) {
    const file = k => `tasarim-${pad(((k - 1 + 10) % 10) + 1)}.html`;
    document.body.insertAdjacentHTML('beforeend', `<div class="switch"><a href="${file(n - 1)}" aria-label="Önceki tasarım">‹</a><a href="index.html">Tasarım ${pad(n)} · ${DESIGNS[n - 1]}</a><a href="${file(n + 1)}" aria-label="Sonraki tasarım">›</a></div>`);
  }

  /* ----- açılış, görünme, sayaç, fare ----- */
  const root = document.documentElement, t0 = performance.now();
  const go = () => root.classList.add('ready');
  const wait = location.hash === '#hizli' || window.self !== window.top ? 0 : 1700;
  addEventListener('load', () => setTimeout(go, Math.max(0, wait - (performance.now() - t0))));
  setTimeout(go, 4000);

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    $$('[data-count]', e.target).forEach(c => {
      const end = +c.dataset.count, s = performance.now();
      const tick = t => { const k = Math.min(1, (t - s) / 1400); c.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + (k === 1 ? c.dataset.suf : ''); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));

  let raf = 0;
  const onScroll = () => { raf = 0; nav.classList.toggle('scrolled', scrollY > 30); root.style.setProperty('--sy', scrollY); };
  addEventListener('scroll', () => raf || (raf = requestAnimationFrame(onScroll)), { passive: true }); onScroll();
  addEventListener('pointermove', e => { root.style.setProperty('--mx', (e.clientX / innerWidth).toFixed(3)); root.style.setProperty('--my', (e.clientY / innerHeight).toFixed(3)); }, { passive: true });
})();
