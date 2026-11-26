// 5 arayüz tasarımını tek şablondan üretir:  node tools/ui-build.js
// Ortak metin/yapı değişikliklerini tools/ui-template.html içinde yapın, sonra bu komutu çalıştırın.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const tpl = fs.readFileSync(path.join(__dirname, 'ui-template.html'), 'utf8');

const INTRO_FONTS = 'family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Jost:wght@300;400;500;600';
const D = [
  { k: 'luks', file: 'ui-1-luks.html', name: 'Lüks', desc: 'Kadife kırmızı, siyah ve krom; klasik serif başlıklar.', color: '#0a0607', fonts: '' },
  { k: 'cam', file: 'ui-2-cam.html', name: 'Cam', desc: 'Glassmorphism: siyah zemin üzerinde kırmızı ışıklar ve buzlu cam paneller.', color: '#080405', fonts: 'family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Outfit:wght@300;400;500;600' },
  { k: 'yumusak', file: 'ui-3-yumusak.html', name: 'Yumuşak', desc: 'Koyu neumorphism: kabartma ve gömme gölgeler, kırmızı vurgu.', color: '#1b1517', fonts: 'family=DM+Serif+Display:ital@0;1&family=Nunito:wght@400;600;800;900' },
  { k: 'editoryal', file: 'ui-4-editoryal.html', name: 'Editoryal', desc: 'Neo-brutalizm: siyah zemin, kalın çerçeveler, sinyal kırmızısı sert gölgeler.', color: '#0e0e0e', fonts: 'family=Archivo+Black&family=Space+Grotesk:wght@400;500;700' },
  { k: 'kil', file: 'ui-5-kil.html', name: 'Kil', desc: 'Claymorphism: koyu kırmızı kil, şişkin ve yuvarlak yüzeyler.', color: '#2a0a10', fonts: 'family=Nunito:wght@400;600;800;900' },
];

D.forEach((d, i) => {
  const prev = D[(i + D.length - 1) % D.length], next = D[(i + 1) % D.length];
  const nav = `<a href="ui-galeri.html" title="Tüm tasarımlar">▦</a><a href="${prev.file}" aria-label="Önceki tasarım">‹</a><span class="cur">${i + 1}/${D.length} · ${d.name}</span><a href="${next.file}" aria-label="Sonraki tasarım">›</a>`;
  const html = tpl
    .replaceAll('{{UI}}', d.k)
    .replaceAll('{{THEME_COLOR}}', d.color)
    .replaceAll('{{FONTS}}', [INTRO_FONTS, d.fonts].filter(Boolean).join('&'))
    .replaceAll('{{UINAV}}', nav);
  fs.writeFileSync(path.join(root, d.file), html);
  console.log('yazıldı:', d.file);
});

// Karşılaştırma galerisi
const cards = D.map((d, i) => `
  <a class="card" href="${d.file}" style="--i:${i}">
    <div class="thumb"><iframe src="${d.file}?intro=0" loading="lazy" tabindex="-1" title="${d.name} önizleme"></iframe></div>
    <div class="info"><b>${i + 1} · ${d.name}</b><span>${d.desc}</span></div>
  </a>`).join('');
fs.writeFileSync(path.join(root, 'ui-galeri.html'), `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Özdemir Perde — 5 Arayüz Tasarımı</title>
<link rel="icon" href="assets/logo.jpg">
<style>
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(900px 500px at 50% -10%,#5a0a1655,transparent),#080405;color:#f6e9ea;font:16px/1.6 system-ui,"Segoe UI",sans-serif}
a{color:inherit;text-decoration:none}
header{text-align:center;padding:52px 20px 28px;display:grid;justify-items:center;gap:10px}
header img{width:120px;border-radius:50%}
h1{font:500 clamp(1.8rem,4vw,2.6rem)/1.1 Georgia,serif;margin:0;color:#ff6b7a}
header p{margin:0;color:#b39a9d;max-width:62ch}
main{width:min(1500px,100% - 32px);margin:0 auto 80px;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(420px,100%),1fr));gap:22px}
.card{background:#140a0c;border:1px solid #d7263d33;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;transition:transform .4s,border-color .4s,box-shadow .4s;opacity:0;animation:in .7s forwards;animation-delay:calc(var(--i)*90ms)}
@keyframes in{from{opacity:0;transform:translateY(24px)}to{opacity:1}}
.card:hover{transform:translateY(-6px);border-color:#d7263d;box-shadow:0 30px 60px -30px #d7263d88}
.thumb{position:relative;aspect-ratio:16/10;overflow:hidden;background:#000}
.thumb iframe{position:absolute;left:0;top:0;width:1280px;height:800px;border:0;transform-origin:0 0;transform:scale(var(--s,.33));pointer-events:none}
.info{padding:16px 18px 18px;display:grid;gap:4px}
.info b{font:500 1.15rem Georgia,serif}
.info span{color:#b39a9d;font-size:14px}
</style>
</head>
<body>
<header>
  <img src="assets/logo.jpg" alt="Özdemir Perde">
  <h1>5 Arayüz Tasarımı</h1>
  <p>Aynı içerik ve özgün bölümler; kırmızı ve siyah tonlarında beş farklı arayüz stili. Açmak için bir tasarıma tıklayın.</p>
</header>
<main>${cards}
</main>
<script>
const fit = () => document.querySelectorAll('.thumb').forEach(t => t.style.setProperty('--s', t.clientWidth / 1280));
addEventListener('resize', fit); fit();
</script>
</body>
</html>
`);
console.log('yazıldı: ui-galeri.html');

// Ana sayfa: kil tasarımı, tasarım gezinme rozeti olmadan
{
  const kil = D.find(d => d.k === 'kil');
  const html = tpl
    .replaceAll('{{UI}}', kil.k)
    .replaceAll('{{THEME_COLOR}}', kil.color)
    .replaceAll('{{FONTS}}', [INTRO_FONTS, kil.fonts].filter(Boolean).join('&'))
    .replace(/<!-- Tasarımlar arası[^\n]*\n<nav class="ui-nav panel"[^\n]*<\/nav>\n/, '');
  fs.writeFileSync(path.join(root, 'index.html'), html);
  console.log('yazıldı: index.html (ana sayfa)');
}
