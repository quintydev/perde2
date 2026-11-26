/* Özdemir Perde — 5 arayüz tasarımı için ortak davranışlar.
   Ürün, özellik ve galeri metinleri burada tek yerden düzenlenir. */
(() => {
  const params = new URLSearchParams(location.search);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const skipIntro = reduce || params.get('intro') === '0';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const WA = '905366232310', wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- İçerik ---------- */
  const P = [
    ['keten', 'Keten Fon Perdeler', 'Doğal keten dokusu, kaliteli kumaşı ve modern görünümüyle salon ve oturma odalarına şıklık kazandıran özel üretim fon perdeler.'],
    ['tul', 'Tül Perdeler', 'Modern desenleri ve kaliteli dokusuyla ışığı en doğru şekilde dağıtan özel tasarım tül perdeler.'],
    ['plise', 'Plise Perdeler', 'Cam balkon, mutfak, ofis ve pimapen camlar için ölçüye özel üretilen kullanışlı plise perde sistemleri.'],
    ['zebra', 'Zebra Perdeler', 'Gündüz ve gece kullanımına uygun, modern yaşam alanları için pratik perde sistemleri.'],
    ['stor', 'Stor Perdeler', 'Minimal tasarım sevenler için sade, kullanışlı ve uzun ömürlü stor perde modelleri.'],
    ['jaluzi', 'Jalüzi Perdeler', 'Alüminyum ve ahşap seçenekleriyle ofis ve evler için şık güneş kontrolü sağlayan perde sistemleri.'],
    ['fon', 'Fon Perdeler', 'Salon, yatak odası ve yaşam alanları için onlarca renk ve kumaş seçeneğiyle özel dikim fon perdeler.'],
    ['celik', 'Çelik Zırh Tül', 'Dayanıklı örgü yapısı sayesinde uzun ömürlü kullanım sunan, modern görünümü ve özel dokusuyla öne çıkan yeni nesil tül perde modeli.'],
  ];
  const F = ['20+ Yıllık Tecrübe', 'Ölçüye Özel Üretim', 'Profesyonel Montaj', 'Kaliteli Kumaş Garantisi', 'Uygun Fiyat Politikası', "Türkiye'nin 81 İline Kargo", 'Ücretsiz Keşif (Çorum Merkez)', 'Satış Sonrası Destek'];
  // Galeri: kategori başına illüstrasyon (tools/gen-gorseller.js). Gerçek fotoğraf gelince dosya adı aynı kalsın.
  const G = [['Keten Fon Perde', 'keten-fon'], ['Tül Perde', 'tul'], ['Plise Perde', 'plise'], ['Zebra Perde', 'zebra'], ['Stor Perde', 'stor'], ['Jalüzi Perde', 'jaluzi'], ['Fon Perde', 'fon'], ['Çelik Zırh Tül', 'celik-tul']];

  $('#kartela').innerHTML = P.map(([k, n, d], i) => `
    <article class="sw-card panel k-${k}">
      <div class="hang"><i></i><i></i></div>
      <div class="sw"><div class="fab tx-${k}">${k === 'jaluzi' ? Array.from({ length: 12 }, (_, j) => `<i style="--d:${j * 35}ms"></i>`).join('') : ''}${k === 'stor' || k === 'plise' ? '<span class="hemb"></span>' : ''}</div></div>
      <div class="tag"><span class="no">No. ${String(i + 1).padStart(2, '0')}</span><h3>${n}</h3><p>${d}</p>
        <a class="q" href="#teklif" data-p="${i}">Fiyat: Teklif Alınız <span>→</span></a></div>
    </article>`).join('');
  $('#feats').innerHTML = F.map((f, i) => `<div class="feat"><span class="cm">${i * 100} cm</span><span class="fn">0${i + 1}</span><b>${f}</b></div>`).join('');
  $('#gal').innerHTML = G.map(([n, f]) => `<figure class="wt"><img class="scene-img" src="assets/gorseller/${f}.svg" alt="${n} örneği" loading="lazy"><span class="ct l"></span><span class="ct r"></span><span class="rod"></span><figcaption class="chip">${n}</figcaption></figure>`).join('');

  /* ---------- Lenis ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- Hero penceresi: zincirle stor kontrolü ---------- */
  const hero = $('.hero'), chain = $('#chain'), win = $('#win');
  const SHEER = { keten: .08, zebra: .42, plise: .18 };
  let mode = 'keten', open = 0;
  function setOpen(v) {
    open = Math.max(0, Math.min(1, v));
    const lit = open + (1 - open) * SHEER[mode];
    hero.style.setProperty('--open', open.toFixed(3));
    hero.style.setProperty('--lit', lit.toFixed(3));
    $('#beads').style.backgroundPositionY = (open * 240).toFixed(1) + 'px';
    $('#litv').textContent = '%' + Math.round(lit * 100);
    chain.setAttribute('aria-valuenow', Math.round(open * 100));
  }
  setOpen(0);
  $$('.modes button').forEach(b => b.addEventListener('click', () => {
    mode = b.dataset.m;
    $('#blindFab').className = 'fab tx-' + mode;
    $$('.modes button').forEach(x => x.classList.toggle('on', x === b));
    setOpen(open);
  }));
  let drag = null;
  chain.addEventListener('pointerdown', e => { drag = { y: e.clientY, o: open }; chain.setPointerCapture(e.pointerId); chain.classList.add('grab'); });
  chain.addEventListener('pointermove', e => {
    if (!drag) return;
    const dy = e.clientY - drag.y;
    setOpen(drag.o + dy / (win.clientHeight * .9));
    gsap.set('#handle', { y: Math.max(-16, Math.min(30, dy * .3)) });
  });
  const endDrag = () => { if (!drag) return; drag = null; chain.classList.remove('grab'); gsap.to('#handle', { y: 0, duration: .5, ease: 'back.out(3)' }); };
  chain.addEventListener('pointerup', endDrag);
  chain.addEventListener('pointercancel', endDrag);
  chain.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { setOpen(open + .1); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { setOpen(open - .1); e.preventDefault(); }
  });

  function heroIn() {
    const st = { v: 0 };
    return gsap.timeline()
      .from('.hero .rv', { y: 40, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out' })
      .from('.window-card', { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', clearProps: 'transform,opacity' }, .15)
      .to(st, { v: .55, duration: 1.8, ease: 'power2.inOut', onUpdate: () => setOpen(st.v) }, .7)
      .from('.hint', { opacity: 0, y: 8, duration: .6 }, '-=.6');
  }

  /* ---------- Açılış: stor yükselişi ---------- */
  const intro = $('#intro');
  if (skipIntro) {
    intro.remove();
    if (reduce) setOpen(.55); else heroIn();
  } else {
    if (lenis) lenis.stop();
    document.documentElement.style.overflow = 'hidden';
    const tag = $('.i-tag');
    tag.innerHTML = [...tag.textContent].map(c => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    const done = () => {
      intro.remove();
      document.documentElement.style.overflow = '';
      if (lenis) lenis.start();
      ScrollTrigger.refresh();
    };
    const tl = gsap.timeline({ onComplete: done });
    tl.from('.i-roll', { scaleY: 0, duration: .6, ease: 'power3.out' })
      .from('.i-roller .br', { y: -44, duration: .5, stagger: .08, ease: 'back.out(2)' }, '<.1')
      .from('.i-chain', { y: -50, opacity: 0, duration: .6, ease: 'power2.out' }, '-=.2')
      .from('.i-eyebrow', { opacity: 0, y: 8, duration: .6 }, '-=.3')
      // Logo: perde gibi ortadan iki yana açılarak belirir, üzerinden altın ışık geçer
      .fromTo('.i-logo', { clipPath: 'inset(0 50% 0 50%)', scale: .94, opacity: .4 }, { clipPath: 'inset(0 0% 0 0%)', scale: 1, opacity: 1, duration: 1.5, ease: 'power3.inOut' }, '-=.1')
      .to('.i-shine', { backgroundPosition: '-20% 0', duration: 1.4, ease: 'power2.inOut' }, '-=.3')
      .from('.i-tag span', { opacity: 0, y: 8, duration: .4, stagger: .025 }, '-=.9')
      .from('.i-label', { opacity: 0, y: 10, duration: .5 }, '<.3')
      // Zincir çekilir: stor biraz kalkar, alttan ışık sızar
      .to('.i-chain', { y: 40, duration: .38, ease: 'power2.in' }, '+=.35')
      .to('.i-beads', { backgroundPositionY: '+=40', duration: .38, ease: 'power2.in' }, '<')
      .to('.i-shade', { yPercent: -7, duration: .38, ease: 'power2.in' }, '<')
      .to('.i-glow', { opacity: 1, duration: .38 }, '<')
      .to('.i-chain', { y: 0, duration: .55, ease: 'back.out(2.4)' })
      .addLabel('rise', '+=.15')
      .set(intro, { backgroundColor: 'transparent' }, 'rise')
      .to('.i-shade', { yPercent: -100, duration: 1.7, ease: 'power3.inOut' }, 'rise')
      .to('.i-roll', { scaleY: 1.7, duration: 1.7, ease: 'power3.inOut' }, 'rise')
      .to('.i-beads', { backgroundPositionY: '+=520', duration: 1.7, ease: 'power3.inOut' }, 'rise')
      .to('.i-glow', { opacity: 0, duration: 1.2 }, 'rise+=.4')
      .to('.i-skip', { opacity: 0, duration: .3 }, 'rise')
      .add(heroIn(), 'rise+=.5')
      .to(['.i-roller', '.i-chain'], { yPercent: -180, opacity: 0, duration: .6, ease: 'power2.in' }, 'rise+=1.5');
    $('.i-skip').addEventListener('click', () => tl.progress(1));
  }

  /* ---------- Kaydırma animasyonları ---------- */
  if (!reduce) {
    $$('.sec-head').forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
    gsap.from('.rail', { scaleX: 0, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: '#kartela', start: 'top 85%' } });
    gsap.from('.sw-card', { y: -50, rotate: i => (i % 2 ? 4 : -4), opacity: 0, duration: 1.2, ease: 'back.out(1.7)', stagger: .08, clearProps: 'transform,opacity', scrollTrigger: { trigger: '#kartela', start: 'top 80%' } });
    gsap.from('.tape', { scaleX: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: '.ruler', start: 'top 80%' } });
    gsap.from('.feat', { y: 30, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.ruler', start: 'top 75%' } });
    ScrollTrigger.batch('.wt', { start: 'top 88%', onEnter: b => b.forEach((el, i) => setTimeout(() => el.classList.add('peek'), i * 140)) });
    const sp = $('#stitchMask'), L = sp.getTotalLength();
    gsap.fromTo(sp, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top 80%', end: 'top 40%', scrub: true } });
    gsap.from('.about > div', { y: 40, opacity: 0, duration: 1, stagger: .15, ease: 'power3.out', scrollTrigger: { trigger: '.about', start: 'top 80%' } });
    gsap.from('.quote-grid > *', { y: 40, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.quote-grid', start: 'top 85%' } });
    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  } else {
    $$('.wt').forEach(w => w.classList.add('peek'));
  }

  /* ---------- Teklif formu + önizleme ---------- */
  const sel = $('#qp'), qw = $('#qw'), qh = $('#qh'), qa = $('#qa');
  sel.innerHTML = P.map(([, n], i) => `<option value="${i}">${n}</option>`).join('');
  function upd() {
    const p = P[sel.value];
    $('#qfab').className = 'fab tx-' + p[0];
    const W = +qw.value || 0, H = +qh.value || 0, A = Math.max(1, +qa.value || 1);
    if (W > 0 && H > 0) {
      const s = Math.min(240 / W, 260 / H);
      $('#qwin').style.width = Math.max(40, W * s) + 'px';
      $('#qwin').style.height = Math.max(40, H * s) + 'px';
    }
    $('#dimW').textContent = W ? W + ' cm' : '— cm';
    $('#dimH').textContent = H ? H + ' cm' : '— cm';
    $('#qarea').textContent = W && H ? (W * H / 10000 * A).toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' m²' : '—';
  }
  [sel, qw, qh, qa].forEach(e => e.addEventListener('input', upd));
  upd();
  $('#quote').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const lines = ['Merhaba, teklif almak istiyorum.', 'Ürün: ' + P[sel.value][1], `Ölçü (en × boy): ${qw.value} × ${qh.value} cm`, 'Adet: ' + (qa.value || 1)];
    if (f.get('ad')) lines.push('Ad: ' + f.get('ad'));
    if (f.get('not')) lines.push('Not: ' + f.get('not'));
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
  });
  $$('.q').forEach(a => a.addEventListener('click', () => { sel.value = a.dataset.p; upd(); }));

  /* ---------- Konum haritası: otomatik yüklenir; yüklenene kadar pinli yer tutucu görünür ---------- */
  const MAP_SRC = 'https://www.google.com/maps?q=' + encodeURIComponent('Yeniyol Mah. Eskisaray Sok. No:3/C, Çorum') + '&hl=tr&z=17&output=embed';
  (() => {
    const f = document.createElement('iframe');
    f.src = MAP_SRC; f.title = 'Özdemir Perde konumu'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    f.addEventListener('load', () => $('.map-ph') && $('.map-ph').remove());
    $('#map').append(f);
  })();
  if (!reduce) gsap.from('.store > *', { y: 40, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.store', start: 'top 85%' } });

  /* ---------- Menü ve sayfa içi bağlantılar ---------- */
  const menu = $('#menu');
  $('#menuBtn').addEventListener('click', () => menu.classList.toggle('open'));
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = $(id);
    if (!t) return;
    e.preventDefault();
    menu.classList.remove('open');
    lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));
})();
