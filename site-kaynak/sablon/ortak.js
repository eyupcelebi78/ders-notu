// Bütün sayfaların paylaştığı parçalar: üst menü, alt menü, sayfa yolu, görsel, düğme
const fs = require('fs'), path = require('path');
const M = require('../metin');
const boyut = JSON.parse(fs.readFileSync(path.join(__dirname, '../boyut.json')));
const AD = 'Keçeli Not', KOK = 'https://kecelinot.com';
// Görsel ve PDF'lerin adresi. Boşken sitenin içinden gelir. Dosya deposuna geçince deponun adresi yazılır:
// görseller DOSYA/a/, PDF'ler DOSYA/pdf/ altında aranır ve site/ içine kopyalanmaz.
const DOSYA = '';
const EPOSTA = 'theeyce@hotmail.com';
const C = { ink: '#20295c', sari: '#ffd23f' };
const css = fs.readFileSync(path.join(__dirname, 'stil.css'), 'utf8').trimEnd();
const LAZY = ' loading="lazy"';
// Sitede görünen dosya adı: gorsel-adi.json içindeki ad (Google görselleri için), yoksa kendi adı. Küçük kopyanın eki korunur
const ADLAR = JSON.parse(fs.readFileSync(path.join(__dirname, '../gorsel-adi.json')));
const acikAd = n => { const m = n.match(/^(.+-\d)(-\d+)$/), [k, ek] = m ? [m[1], m[2]] : [n, '']; return (ADLAR[k] || k) + ek; };
const adres = n => `${DOSYA}/a/${acikAd(n)}.webp`;
const pdfAdres = n => DOSYA ? `${DOSYA}/pdf/${n.bilgi.pdf}` : n.yol + n.bilgi.pdf;
const tam = u => /^https?:/.test(u) ? u : KOK + u;
// Büyük görsellerin küçük kopyaları vardır, tarayıcı ekrana yeteni seçer. "yer": görselin sayfada kapladığı genişlik (sizes)
const kucukler = b => b[0] < 700 ? [] : [320, 720].filter(w => w < b[0] * .9);
const img = (n, alt, st = '', ek = '', yer = '') => {
  const b = boyut[n]; if (!b) throw new Error(`görsel yok: ${n} (gorsel.js içine kesim ekleyip "npm run gorsel" çalıştır)`);
  const set = yer && kucukler(b).length ? ` srcset="${kucukler(b).map(w => `${adres(`${n}-${w}`)} ${w}w`).join(', ')}, ${adres(n)} ${b[0]}w" sizes="${yer}"` : '';
  return `<img src="${adres(n)}"${set} width="${b[0]}" height="${b[1]}" alt="${alt}" style="${st}"${ek}>`;
};
const enFazla = px => `(max-width:${px + 40}px) 92vw, ${px}px`;

// Beyaz yazılı zeminde (ders renkleri, lacivert) açık, sarı ve beyazda koyu logo
const logo = (renk, en) => `<img src="/${renk === '#fff' ? 'logo-koyu-zemin' : 'logo'}.svg" width="${en}" height="${Math.round(en * 1080 / 5390)}" alt="${AD}">`;
const ust = (site, renk, zemin) => `<header class="b ust" style="background:${zemin};padding-block:10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0 24px"><a href="/">${logo(renk, 174)}</a><nav aria-label="Ana menü" style="display:flex;flex-wrap:wrap;gap:0 22px"><a href="/#dersler" style="color:${renk}">Dersler</a>${site.dersler.filter(d => d.sayfa).map(d => `<a href="${d.yol}" style="color:${renk}">${d.ad}</a>`).join('')}${site.menu.map(n => `<a href="${n.yol}" style="color:${renk}">${n.ders.menu}</a>`).join('')}</nav></header>`;
const alt = site => { const b = (y, m) => `<a href="${y}" style="color:#fff">${m}</a>`; return `<footer class="b" style="background:${C.ink};color:#fff;padding-block:44px"><div class="iki" style="align-items:start"><div>${logo('#fff', 190)}<p style="margin-top:14px">Bir hata görürsen <a href="mailto:${EPOSTA}" style="color:#fff">${EPOSTA}</a> adresine yaz, düzeltelim.</p></div><nav aria-label="Alt menü" class="ust" style="display:flex;flex-direction:column">${b('/', 'Bütün dersler')}${b('/yks-sayac/', 'YKS sayaç')}${site.dersler.filter(d => d.sayfa).map(d => b(d.yol, d.ad + ' ders notları')).join('')}${site.vitrin.filter(n => n).map(n => b(n.yol, notAdi(n))).join('')}</nav></div></footer>`; };
const yol = (son, ara = '', r = '#fff') => `<nav aria-label="Sayfa yolu" class="ust" style="display:flex;flex-wrap:wrap;gap:0 10px;align-items:center;font-size:15px"><a href="/" style="color:${r}">Ana sayfa</a><span aria-hidden="true">/</span>${ara || ''}<span>${son}</span></nav>`;

const org = { '@type': 'Organization', name: AD, url: KOK + '/', logo: KOK + '/simge.png' };
const kirinti = l => ({ '@type': 'BreadcrumbList', itemListElement: l.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: KOK + u })) });
const notAdi = n => n.bilgi.kisa + (n.bilgi.tur === 'poster' ? '' : ' ders notu');

// Not ve poster sayfalarının ortak parçaları
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const tarih = t => { const [y, a, g] = t.split('-').map(Number); return `${g} ${AY[a - 1]} ${y}`; };
const pdfDugme = n => `<a class="dug" style="background:#ffd23f;color:#20295c" href="${DOSYA ? pdfAdres(n) : n.bilgi.pdf}" download>PDF’i indir (${n.mb} MB)</a>`;
const kunye = (n, ara = '30px') => `<p style="margin-top:${ara};font-size:15px">Hazırlayan: ${AD}, yapay zekâ desteğiyle. Son güncelleme: ${tarih(n.bilgi.guncelleme)}.</p>`;
const adimlar = (x, site) => `<section class="b" style="background:${C.sari};padding-block:clamp(40px,6vw,72px)"><h2>${x.ad}</h2><ol style="margin:18px 0 0;padding-left:1.3em;max-width:62ch;display:grid;gap:10px">${M.maddeler(x.parcalar[0], site.adres)}</ol>${x.parcalar.slice(1).map(s => `<div style="margin-top:24px;max-width:680px">${M.parca(s, site.adres)}</div>`).join('')}</section>`;
// "ilgili" listesi: aynı dersten "basinc", başka dersten "tyt/fizik-konulari", dersin toplama sayfası "9-fizik". [adres, yazı] döner
const ilgililer = (liste, ders, site) => liste.map(a => {
  if (a === 'yks-sayac') return ['/yks-sayac/', 'YKS sayacı'];
  const d = site.dersler.find(x => x.id === a), n = site.notlar[a.includes('/') ? a : `${ders.id}/${a}`];
  if (d && d.sayfa) return [d.yol, d.ad + ' ders notları'];
  if (!n) throw new Error(`"ilgili" içinde olmayan not: ${a}`);
  return [n.yol, notAdi(n)];
});
const ilgiliMenu = (liste, baslik = 'İlgili notlar', h = 'h3') => liste.length ? `<nav aria-labelledby="ilgili" style="margin-top:34px"><${h} id="ilgili">${baslik}</${h}><ul style="list-style:none;margin:4px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:0 28px">${liste.map(([u, y]) => `<li><a href="${u}" style="font-weight:600;min-height:44px;display:inline-flex;align-items:center">${y}</a></li>`).join('')}</ul></nav>` : '';
// Yan yana kartlar: "### başlık", altında çizim, formül ve yazı. İlk başlıktan öncesi üstte, "---" sonrası altta durur
const kartlar = (x, site, bas = x.ad) => {
  const c = x.parcalar.indexOf('---'), son = c < 0 ? [] : x.parcalar.slice(c + 1), hepsi = c < 0 ? x.parcalar : x.parcalar.slice(0, c), i = hepsi.findIndex(p => p.startsWith('### '));
  const P = (s, ps) => M.parca(s, site.adres, ps);
  const ic = s => {
    const g = M.gorselOku(s); if (g) return `<div style="margin:12px 0">${img(g.ad, g.alt, `width:min(100%,${g.en}px)`, LAZY, enFazla(+g.en))}</div>`;
    return s.startsWith('$ ') ? (s.includes('|') ? P(s) : `<div style="padding-block:20px">${P(s)}</div>`) : P(s, ' style="margin-top:8px"');
  };
  return `<h2 id="${x.id}">${bas}</h2>${hepsi.slice(0, i).map(s => s[0] === '>' ? `<div style="margin-top:20px">${P(s)}</div>` : P(s, ' style="margin-top:16px"')).join('')}<ul class="iki" style="list-style:none;margin:26px 0 0;padding:0;align-items:start;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))">${M.kartlar(hepsi.slice(i)).map(k => `<li><h3>${k.ad}</h3>${k.ic.map(ic).join('')}</li>`).join('')}</ul>${son.map(s => s.startsWith('![') ? `<div style="margin-top:26px">${ic(s)}</div>` : s[0] === '>' ? `<div style="margin-top:26px">${P(s)}</div>` : P(s, ' style="margin-top:26px"')).join('')}`;
};
const notSayfasi = (n, { tur, html }) => {
  const { bilgi: b, ders } = n, url = KOK + n.yol, kapak = `${b.gorsel}-1`;
  return { yol: n.yol, tur: 'article', baslik: b.baslik, aciklama: b.aciklama, og: kapak, tarih: b.guncelleme, html, sema: [{ '@type': ['Article', 'LearningResource'], headline: b.h1, url, inLanguage: 'tr', learningResourceType: tur, educationalLevel: ders.seviye, isAccessibleForFree: true, datePublished: b.yayin, dateModified: b.guncelleme, image: tam(adres(kapak)), author: org, publisher: org, encoding: { '@type': 'MediaObject', encodingFormat: 'application/pdf', contentUrl: tam(pdfAdres(n)) } }, kirinti([['Ana sayfa', '/'], ...(ders.sayfa ? [[ders.ad, ders.yol]] : []), [b.kisa, n.yol]])] };
};
module.exports = { AD, KOK, DOSYA, kucukler, C, css, LAZY, acikAd, adres, tam, img, enFazla, notAdi, ilgililer, ilgiliMenu, kartlar, ust, alt, yol, org, kirinti, pdfDugme, kunye, adimlar, notSayfasi, tarih };
