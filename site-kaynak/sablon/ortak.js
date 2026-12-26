// Bütün sayfaların paylaştığı parçalar: üst menü, alt menü, sayfa yolu, görsel, düğme
const fs = require('fs'), path = require('path');
const boyut = JSON.parse(fs.readFileSync(path.join(__dirname, '../boyut.json')));
const AD = 'Keçeli Not', KOK = 'https://example.com'; // geçici ad ve adres
const EPOSTA = '[E-POSTA ADRESİ]';
const C = { ink: '#20295c', sari: '#ffd23f' };
const css = fs.readFileSync(path.join(__dirname, 'stil.css'), 'utf8').trimEnd();
const LAZY = ' loading="lazy"';
const adres = n => `/a/${n}.webp`;
const img = (n, alt, st = '', ek = '') => { if (!boyut[n]) throw new Error(`görsel yok: ${n} (gorsel.js içine kesim ekleyip "npm run gorsel" çalıştır)`); return `<img src="${adres(n)}" width="${boyut[n][0]}" height="${boyut[n][1]}" alt="${alt}" style="${st}"${ek}>`; };

const ust = (site, renk, zemin) => `<header class="b ust" style="background:${zemin};padding-block:10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0 24px"><a href="/" class="el" style="color:${renk};font-size:25px;font-weight:800">${AD}</a><nav aria-label="Ana menü" style="display:flex;gap:22px"><a href="/#dersler" style="color:${renk}">Dersler</a>${site.dersler.filter(d => d.sayfa).map(d => `<a href="${d.yol}" style="color:${renk}">${d.ad}</a>`).join('')}</nav></header>`;
const alt = site => { const b = (y, m) => `<a href="${y}" style="color:#fff">${m}</a>`; return `<footer class="b" style="background:${C.ink};color:#fff;padding-block:44px"><div class="iki" style="align-items:start"><div><p class="el" style="font-size:25px;font-weight:800">${AD}</p><p style="margin-top:8px">Notları yapay zekâ desteğiyle hazırlıyoruz. Bir hata görürsen ${EPOSTA} adresine yaz, düzeltelim.</p></div><nav aria-label="Alt menü" class="ust" style="display:flex;flex-direction:column">${b('/', 'Bütün dersler')}${site.dersler.filter(d => d.sayfa).map(d => b(d.yol, d.ad + ' ders notları')).join('')}${site.vitrin.filter(n => n).map(n => b(n.yol, n.bilgi.kisa + ' ders notu')).join('')}</nav></div></footer>`; };
const yol = (son, ara = '', r = '#fff') => `<nav aria-label="Sayfa yolu" class="ust" style="display:flex;flex-wrap:wrap;gap:0 10px;align-items:center;font-size:15px"><a href="/" style="color:${r}">Ana sayfa</a><span aria-hidden="true">/</span>${ara}<span>${son}</span></nav>`;

const org = { '@type': 'Organization', name: AD, url: KOK + '/' };
const kirinti = l => ({ '@type': 'BreadcrumbList', itemListElement: l.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: KOK + u })) });
module.exports = { AD, KOK, C, css, LAZY, adres, img, ust, alt, yol, org, kirinti };
