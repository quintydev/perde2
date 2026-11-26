// Kategori başına illüstrasyon (SVG) üretir: node tools/gen-gorseller.js
// Bunlar fotoğraf değildir; gerçek ürün fotoğrafları gelince assets/gorseller/ dosyalarının yerine konabilir.
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..', 'assets', 'gorseller');
fs.mkdirSync(out, { recursive: true });

const W = 800, H = 600;
const frame = `<rect x="150" y="60" width="500" height="420" fill="#120d0b"/>
  <g stroke="#0a0706" stroke-width="16" fill="none"><rect x="162" y="72" width="476" height="396"/><line x1="400" y1="72" x2="400" y2="468"/><line x1="162" y1="270" x2="638" y2="270"/></g>`;
const sky = `<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a22"/><stop offset=".6" stop-color="#8e2a36"/><stop offset="1" stop-color="#d9a35c"/></linearGradient>
  <radialGradient id="sun" cx=".7" cy=".3" r=".3"><stop offset="0" stop-color="#fff1c9"/><stop offset="1" stop-color="#fff1c900"/></radialGradient></defs>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#0a0708"/>
  <rect x="170" y="80" width="460" height="380" fill="url(#sky)"/>
  <rect x="170" y="80" width="460" height="380" fill="url(#sun)"/>
  <path d="M170 380 Q260 330 340 370 T520 360 T630 380 V460 H170Z" fill="#4a1e26"/>
  <path d="M170 410 Q300 380 420 404 T630 400 V460 H170Z" fill="#1f0b10"/>`;
const floor = `<rect x="0" y="468" width="${W}" height="132" fill="#15100d"/><ellipse cx="400" cy="480" rx="330" ry="14" fill="#000" opacity=".5"/>`;
const rod = (y = 58) => `<line x1="110" y1="${y}" x2="690" y2="${y}" stroke="#c9a04a" stroke-width="7" stroke-linecap="round"/><circle cx="110" cy="${y}" r="8" fill="#e8c877"/><circle cx="690" cy="${y}" r="8" fill="#e8c877"/>`;

// Kumaş türüne göre pencere üstü tasarım
const S = {
  'keten-fon': () => `
    <defs><linearGradient id="k" x1="0" x2="1"><stop offset="0" stop-color="#6b5a3c"/><stop offset=".5" stop-color="#b9a174"/><stop offset="1" stop-color="#6b5a3c"/></linearGradient></defs>
    ${[0, 1].map(s => `<path d="M${s ? 620 : 180} 72 C${s ? 560 : 240} 180 ${s ? 540 : 260} 300 ${s ? 600 : 200} 520 L${s ? 690 : 110} 520 L${s ? 690 : 110} 72Z" fill="url(#k)" opacity=".96"/>`).join('')}
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${200 + i * 8} 80 C${190 + i * 8} 200 ${200 + i * 8} 300 ${190 + i * 8} 500" stroke="#3a2f1e" stroke-width="2" fill="none" opacity=".4"/>`).join('')}`,
  'tul': () => `
    ${Array.from({ length: 20 }, (_, i) => `<line x1="${170 + i * 24}" y1="80" x2="${170 + i * 24}" y2="460" stroke="#fff6e8" stroke-width="3" opacity=".42"/>`).join('')}
    <path d="M170 80 H630 V110 Q400 130 170 110Z" fill="#fff6e8" opacity=".2"/>
    ${[0, 1].map(s => `<path d="M${s ? 630 : 170} 80 C${s ? 560 : 240} 220 ${s ? 560 : 240} 320 ${s ? 630 : 170} 460 L${s ? 630 : 170} 80Z" fill="#fff6e8" opacity=".12"/>`).join('')}`,
  'plise': () => `
    ${Array.from({ length: 34 }, (_, i) => `<line x1="170" y1="${82 + i * 11}" x2="630" y2="${82 + i * 11}" stroke="${i % 2 ? '#f3e3c4' : '#b59b72'}" stroke-width="5" opacity=".75"/>`).join('')}
    <rect x="170" y="80" width="460" height="6" fill="#e8c877"/>`,
  'zebra': () => `
    ${Array.from({ length: 12 }, (_, i) => `<rect x="170" y="${80 + i * 32}" width="460" height="16" fill="#e9dcc2" opacity=".78"/><rect x="170" y="${96 + i * 32}" width="460" height="16" fill="#120d0b" opacity=".7"/>`).join('')}
    <rect x="170" y="80" width="460" height="6" fill="#e8c877"/>`,
  'stor': () => `
    <rect x="170" y="80" width="460" height="22" fill="#c9a04a"/>
    <rect x="170" y="102" width="460" height="358" fill="#5a1620" opacity=".94"/>
    ${Array.from({ length: 12 }, (_, i) => `<line x1="170" y1="${130 + i * 28}" x2="630" y2="${130 + i * 28}" stroke="#2a0a0f" stroke-width="2" opacity=".5"/>`).join('')}`,
  'jaluzi': () => `
    ${Array.from({ length: 22 }, (_, i) => `<rect x="170" y="${82 + i * 17}" width="460" height="12" rx="2" fill="${i % 2 ? '#3a342e' : '#554d44'}"/><rect x="170" y="${82 + i * 17}" width="460" height="2" fill="#e8c877" opacity=".5"/>`).join('')}`,
  'fon': () => `
    <defs><linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#2a0609"/><stop offset=".5" stop-color="#8e1f2c"/><stop offset="1" stop-color="#2a0609"/></linearGradient></defs>
    <rect x="170" y="80" width="460" height="390" fill="url(#v)"/>
    ${Array.from({ length: 14 }, (_, i) => `<line x1="${190 + i * 32}" y1="80" x2="${190 + i * 32}" y2="470" stroke="#000" stroke-width="5" opacity=".35"/><line x1="${200 + i * 32}" y1="80" x2="${200 + i * 32}" y2="470" stroke="#ff8a8f" stroke-width="2" opacity=".18"/>`).join('')}`,
  'celik-tul': () => `
    <rect x="170" y="80" width="460" height="390" fill="#2b2622"/>
    ${Array.from({ length: 30 }, (_, i) => `<line x1="170" y1="${80 + i * 13}" x2="630" y2="${80 + i * 13}" stroke="#a79a86" stroke-width="1.2" opacity=".5"/>`).join('')}
    ${Array.from({ length: 36 }, (_, i) => `<line x1="${170 + i * 13}" y1="80" x2="${170 + i * 13}" y2="470" stroke="#a79a86" stroke-width="1.2" opacity=".5"/>`).join('')}`,
};

// Pencere ve kumaşı tek sahne olarak birleştir
const ORDER = ['keten-fon', 'tul', 'plise', 'zebra', 'stor', 'jaluzi', 'fon', 'celik-tul'];
ORDER.forEach(name => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
  ${sky}
  ${floor}
  ${frame}
  ${S[name]()}
  ${rod()}
</svg>`;
  fs.writeFileSync(path.join(out, name + '.svg'), svg);
  console.log('yazıldı:', name + '.svg');
});
