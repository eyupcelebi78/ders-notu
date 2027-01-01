// icerik/ + sablon/ → site/. "--yayin" ile çalışınca boş alan ya da geçici adres kalırsa durur.
const fs = require('fs'), path = require('path');
const { oku } = require('./metin'), { AD, KOK, DOSYA, css, acikAd, adres, tam } = require('./sablon/ortak');
const YAYIN = process.argv.includes('--yayin');
const ICERIK = path.join(__dirname, '../icerik'), PDF = path.join(__dirname, '../notlar/pdf'), CIKTI = path.join(__dirname, '../site');
const json = d => JSON.parse(fs.readFileSync(path.join(ICERIK, d), 'utf8')), var_ = d => fs.existsSync(path.join(ICERIK, d));
const hatalar = [];
const dene = (ad, f) => { try { return f(); } catch (e) { hatalar.push(`${ad}: ${e.message}`); } };

// ---------- içeriği oku ----------
const sayac = require('./sablon/sayac'), yks = json('yks-tarihleri.json'); dene('yks-tarihleri.json', () => sayac.kontrol(yks));
const ana = json('ana-sayfa.json'), dersler = json('dersler.json'), notlar = {};
for (const d of dersler) {
  if (var_(`${d.id}/_ders.md`)) d.sayfa = oku(path.join(ICERIK, d.id, '_ders.md'));
  d.notlar = d.notlar || (d.uniteler || []).flatMap(u => u.notlar);
  for (const n of d.notlar) if (n.dosya && var_(`${d.id}/${n.dosya}.md`)) dene(`${d.id}/${n.dosya}.md`, () => {
    const s = oku(path.join(ICERIK, d.id, n.dosya + '.md')), b = s.bilgi;
    for (const k of ['baslik', 'aciklama', 'h1', 'kisa', 'giris', 'pdf', 'gorsel', 'yayin', 'guncelleme', ...(b.tur === 'poster' ? ['kaynak'] : [])]) if (!b[k]) throw new Error(`"${k}" eksik`);
    if (b.guncelleme < b.yayin) b.guncelleme = b.yayin; // siteye konan not, konduğu gün güncel sayılır
    s.sorular = s.bolumler.find(x => x.tur === 'sorular'); if (!s.sorular && b.tur !== 'poster') throw new Error('{sorular} bölümü yok');
    s.mb = (fs.statSync(path.join(PDF, b.pdf)).size / 1e6).toFixed(1).replace('.', ',');
    n.sayfa = notlar[`${d.id}/${n.dosya}`] = Object.assign(s, { ders: d, yol: `${d.yol}${n.dosya}/` });
  });
  // Listeye yazılmamış not dosyası sitede kaybolmasın
  if (fs.existsSync(path.join(ICERIK, d.id))) for (const f of fs.readdirSync(path.join(ICERIK, d.id))) if (f.endsWith('.md') && f !== '_ders.md' && !d.notlar.some(n => n.dosya + '.md' === f)) hatalar.push(`${d.id}/${f}: dersler.json içinde yok`);
}
const site = { yks, dersler, notlar, menu: dersler.filter(d => d.menu).map(d => d.notlar.find(n => n.sayfa).sayfa), vitrin: ana.vitrin.map(v => notlar[v.not]), adres: a => { if (a === 'yks-sayac') return sayac.YOL; const n = notlar[a]; if (!n) throw new Error(`böyle bir not yok: ${a}`); return n.yol; } };
const bitir = () => { if (hatalar.length) { console.error(`\n${hatalar.length} hata, site yazılmadı:\n- ` + hatalar.join('\n- ')); process.exit(1); } };
bitir();

// ---------- sayfaları kur ----------
const sayfalar = [
  dene('ana sayfa', () => require('./sablon/ana')(ana, site)),
  dene('yks-tarihleri.json', () => sayac.sayfa(yks, site)),
  ...dersler.filter(d => d.sayfa).map(d => dene(`${d.id}/_ders.md`, () => require('./sablon/ders')(d, site))),
  ...Object.entries(notlar).map(([k, n]) => dene(k + '.md', () => require(n.bilgi.tur === 'poster' ? './sablon/poster' : './sablon/not')(n, site))),
];
const yok = dene('404', () => require('./sablon/bulunamadi')(site));
bitir();
const FONT = ['figtree-1', 'shantell-sans-1'].map(f => `<link rel="preload" href="/yazi/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('');
for (const s of [...sayfalar, yok]) {
  const url = KOK + s.yol, adli = `${s.baslik} | ${AD}`, baslik = adli.length > 60 ? s.baslik : adli; // uzun başlıkta site adı düşer
   s.tamBaslik = baslik;
  s.belge = `<!doctype html>\n<html lang="tr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${baslik}</title>\n<meta name="description" content="${s.aciklama}">\n<link rel="canonical" href="${url}">\n<meta property="og:type" content="${s.tur}">\n<meta property="og:locale" content="tr_TR">\n<meta property="og:title" content="${baslik}">\n<meta property="og:description" content="${s.aciklama}">\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${tam(s.og[0] === '/' ? s.og : adres(s.og))}">\n<meta name="twitter:card" content="summary_large_image">\n${s === yok ? '<meta name="robots" content="noindex">\n' : ''}<link rel="icon" href="/favicon.ico" sizes="48x48">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n${FONT}\n<style>${css}</style>\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': s.sema })}</script>\n</head>\n<body><div class="s">${s.html}</div></body>\n</html>\n`;
}

// ---------- kontrol et ----------
const gorseller = fs.readdirSync(path.join(__dirname, 'a')).filter(f => f.endsWith('.webp')).map(f => [f, `/a/${acikAd(f.slice(0, -5))}.webp`]), gorselYolu = new Set(gorseller.map(g => g[1]));
if (gorselYolu.size !== gorseller.length) hatalar.push('gorsel-adi.json iki görsele aynı adı veriyor');
const yollar = new Set(sayfalar.map(s => s.yol)), gorulen = new Map();
for (const s of [...sayfalar, yok]) {
  const h = m => hatalar.push(`${s.yol} ${m}`), arasi = (ad, m, a, b) => { if (m.length < a || m.length > b) h(`${ad} ${m.length} karakter, ${a}-${b} olmalı`); };
  arasi('başlık', s.tamBaslik, 30, 60); arasi('açıklama', s.aciklama, 120, 160);
  for (const m of [s.tamBaslik, s.aciklama]) { if (gorulen.has(m)) h(`başlık ya da açıklama ${gorulen.get(m)} ile aynı`); gorulen.set(m, s.yol); }
  if ((s.html.match(/<h1/g) || []).length !== 1) h('tek h1 olmalı');
  const kimlik = [...s.html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); if (new Set(kimlik).size !== kimlik.length) h('aynı #kimlik iki kez kullanılmış');
  for (const [, u] of s.html.matchAll(/href="(\/[^"#]*)/g)) if (!yollar.has(u)) h(`kırık bağlantı: ${u}`);
  for (const [, u] of s.html.matchAll(/[ "](\/a\/[\w-]+\.webp)/g)) if (!DOSYA && !gorselYolu.has(u)) h(`görsel dosyası yok: ${u} (node site-kaynak/kucult.js)`);
  // Üst ve alt menü ile sayfa yolu dışında, sayfaya en az 3 başka sayfadan bağlantı gelmeli
  if (s !== yok && s.yol !== '/') { const gelen = sayfalar.filter(x => x !== s && x.html.slice(x.html.indexOf('<main>'), x.html.indexOf('</main>')).replace(/<nav aria-label="Sayfa yolu".*?<\/nav>/s, '').includes(`href="${s.yol}"`)).length; if (gelen < 3) h(`yalnızca ${gelen} sayfadan bağlantı alıyor, en az 3 olmalı (dersler.json "ilgili" ya da metin içi bağlantı)`); }
  if (YAYIN) for (const m of new Set(s.belge.match(/\[[A-ZÇĞİÖŞÜ][^\]"{}]{3,}\]|example\.com/g) || [])) h(`yayından önce doldurulmalı: ${m}`);
}
bitir();

// ---------- yaz ----------
fs.rmSync(CIKTI, { recursive: true, force: true });
for (const s of sayfalar) { fs.mkdirSync(CIKTI + s.yol, { recursive: true }); fs.writeFileSync(CIKTI + s.yol + 'index.html', s.belge); }
if (!DOSYA) for (const n of Object.values(notlar)) fs.copyFileSync(path.join(PDF, n.bilgi.pdf), CIKTI + n.yol + n.bilgi.pdf);
if (yks.takvimPdf) fs.copyFileSync(sayac.pdfYolu(yks), CIKTI + sayac.YOL + yks.takvimPdf);
if (!DOSYA) { fs.mkdirSync(CIKTI + '/a'); for (const [f, u] of gorseller) fs.copyFileSync(path.join(__dirname, 'a', f), CIKTI + u); }
fs.writeFileSync(CIKTI + '/404.html', yok.belge);
fs.cpSync(path.join(__dirname, 'kok'), CIKTI, { recursive: true }); // favicon gibi kökte duran dosyalar
fs.writeFileSync(CIKTI + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${KOK}/sitemap.xml\n`);
// Açıklaması olan (süs olmayan) görseller site haritasında sayfasıyla birlikte durur
const resimler = s => [...new Set([...s.html.matchAll(/<img src="([^"]*\/a\/[^"]+)"[^>]*? alt="[^"]/g)].map(m => m[1]))].map(u => `<image:image><image:loc>${tam(u)}</image:loc></image:image>`).join('');
fs.writeFileSync(CIKTI + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sayfalar.map(s => `<url><loc>${KOK + s.yol}</loc><lastmod>${s.tarih}</lastmod>${resimler(s)}</url>`).join('\n')}\n</urlset>\n`);
console.log(`${sayfalar.length} sayfa yazıldı`);
