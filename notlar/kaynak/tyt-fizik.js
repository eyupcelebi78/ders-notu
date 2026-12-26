const K = require('./kalem'), path = require('path'); const { PEN, ink, blob, shape, dot, swipe, line, arrow, at, r, seed, fill } = K;
const { T, yaz } = require('./sayfa');
seed(71);
const kare = (w, h) => { const o = [], p = [[-w, -h], [w, -h], [w, h], [-w, h]]; p.forEach((v, i) => { const n = p[(i + 1) % 4]; for (let q = 0; q < 4; q++) o.push([v[0] + (n[0] - v[0]) * q / 4 + r(-.4, .4), v[1] + (n[1] - v[1]) * q / 4 + r(-.4, .4)]); }); return o; };
// Küçük ünite çizimleri, yaklaşık 46x46
const D = {
  atom: c => [0, 60, 120].map(q => at(0, 0, 1, q, ink(blob(0, 0, 23, 9, .02, 12), 2.2, c, true))).join('') + dot(0, 0, 4.6, PEN.ink),
  kap: c => shape(kare(15, 15), c, 2.4) + line(-22, 18, 22, 18, 2.4),
  araba: c => shape([[-23, 8], [-22, -2], [-12, -4], [-6, -14], [8, -14], [14, -4], [22, -1], [23, 8], [0, 9]], c, 2.4) + shape(blob(-12, 10, 5.5, 5.5, .04, 8), '#aab2d2', 2.2) + shape(blob(12, 10, 5.5, 5.5, .04, 8), '#aab2d2', 2.2),
  simsek: c => shape([[4, -23], [-13, 3], [-2, 3], [-6, 23], [13, -5], [2, -5], [9, -23]].flatMap((v, i, a) => { const n = a[(i + 1) % 7]; return [v, [(v[0] * 2 + n[0]) / 3, (v[1] * 2 + n[1]) / 3], [(v[0] + n[0] * 2) / 3, (v[1] + n[1] * 2) / 3]]; }), c, 2.3, { o: .6 }),
  termo: c => shape([[-5, -22], [0, -25], [5, -22], [5, 0], [5, 7], [10, 14], [6, 22], [0, 24], [-6, 22], [-10, 14], [-5, 7], [-5, 0]], '#dfe6f5', 2.4) + ink([[0, -8], [0, 2], [0, 14]], 3.6, c) + dot(0, 15, 6, c),
  yuk: c => shape(blob(-12, 0, 11, 11, .04, 9), c, 2.3) + shape(blob(13, 0, 11, 11, .04, 9), PEN.sky, 2.3) + line(-17, 0, -7, 0, 2.4, PEN.ink, 0) + line(-12, -5, -12, 5, 2.4, PEN.ink, 0) + line(8, 0, 18, 0, 2.4, PEN.ink, 0),
  miknatis: c => ink([[-14, 20], [-15, 0], [-10, -14], [0, -19], [10, -14], [15, 0], [14, 20]], 13, PEN.ink) + ink([[-14, 19], [-15, 0], [-10, -14], [0, -19], [10, -14], [15, 0], [14, 19]], 8.6, c) + line(-14, 13, -14, 19, 8.6, '#fff', 0) + line(14, 13, 14, 19, 8.6, '#fff', 0),
  yuzen: c => shape(kare(11, 10), PEN.brown, 2.3) + fill([[-24, 2], [0, 1], [24, 2], [24, 12], [24, 22], [0, 22], [-24, 22], [-24, 12]], c, { o: .5, w: 6, shift: 0 }) + ink([[-25, 2], [-15, -1], [-5, 3], [5, -1], [15, 3], [25, 0]], 2.4, '#2b8fd6') + arrow([[0, 21], [.3, 10], [0, -4]], 2.6, PEN.red, 7),
  dalga: c => ink([[-25, 0], [-19, -13], [-12, 0], [-6, 13], [0, 0], [6, -13], [12, 0], [19, 13], [25, 0]], 4, c),
  mercek: c => shape([[0, -23], [6, -12], [8, 0], [6, 12], [0, 23], [-6, 12], [-8, 0], [-6, -12]], PEN.sky, 2.4) + ink([[-25, -11], [-12, -11], [0, -11], [12, -4], [25, 4]], 2.4, c) + ink([[-25, 11], [-12, 11], [0, 11], [12, 4], [25, -4]], 2.4, c),
};
const sol = [
  ['Fizik bilimine giriş', PEN.purple, 'atom', ['Fizik biliminin önemi', 'Fiziğin uygulama alanları', 'Fiziksel nicelikler', 'Bilim araştırma merkezleri']],
  ['Madde ve özellikleri', PEN.brown, 'kap', ['Kütle, hacim ve özkütle', 'Dayanıklılık', 'Yapışma ve birbirini tutma']],
  ['Hareket ve kuvvet', PEN.red, 'araba', ['Hareket', 'Kuvvet', 'Newton’ın hareket yasaları', 'Sürtünme kuvveti']],
  ['Enerji', PEN.yellow, 'simsek', ['İş, enerji ve güç', 'Mekanik enerji', 'Enerjinin korunumu', 'Verim', 'Enerji kaynakları']],
  ['Isı ve sıcaklık', PEN.orange, 'termo', ['Isı ve sıcaklık', 'Hâl değişimi', 'Isıl denge', 'Enerji iletim yolları', 'Genleşme']],
  ['Elektrostatik', PEN.pink, 'yuk', ['Elektrik yükleri']]];
const sag = [
  ['Elektrik ve manyetizma', PEN.red, 'miknatis', ['Akım, potansiyel farkı, direnç', 'Elektrik devreleri', 'Mıknatıs ve manyetik alan', 'Akım ve manyetik alan']],
  ['Basınç ve kaldırma kuvveti', PEN.sky, 'yuzen', ['Basınç', 'Kaldırma kuvveti']],
  ['Dalgalar', PEN.teal, 'dalga', ['Dalgaların temel kavramları', 'Yay dalgası', 'Su dalgası', 'Ses dalgası', 'Deprem dalgası']],
  ['Optik', PEN.green, 'mercek', ['Aydınlanma', 'Gölge', 'Yansıma', 'Düzlem ayna', 'Küresel aynalar', 'Kırılma', 'Mercekler', 'Prizmalar', 'Renk']]];
let a = '', t = '', no = 0;
t += `<h1 class="t" style="left:42px;top:26px;width:720px;font-size:53px;line-height:76px"><span style="color:${PEN.purple}">TYT Fizik</span> <span style="color:${PEN.orange}">Konuları</span> <span class="ve">2027</span></h1>`;
a += ink([[48, 108], [220, 102], [430, 110], [690, 104]], 5, PEN.teal);
t += T(46, 120, 700, 'Bitirdikçe kutuları boya: önce konuyu çalış, sonra soru çöz, birkaç gün sonra tekrar et.', '', 'font-size:15.4px');
const kol = (x, y, sinif, U, bos, hc) => {
  a += swipe(x - 4, y + 6, 92, 26, hc, .5); t += T(x, y, 200, `<h2>${sinif}</h2>`);
  ['konu', 'soru', 'tekrar'].forEach((s, i) => t += T(x + 243 + i * 34, y + 14, 42, s, 'lab c', 'font-size:12.4px'));
  y += 48;
  U.forEach(([ad, c, d, L]) => {
    no++; a += at(x + 25, y + 21, .84, 0, D[d](c)); a += swipe(x + 53, y + 10, ad.length * 9.2 + 30, 22, c, .42);
    t += T(x + 58, y + 11, 290, `<b>${no}. ${ad}</b>`, '', 'font-size:16.4px'); y += 44;
    L.forEach(k => { t += T(x + 58, y, 180, k, '', `white-space:nowrap;font-size:${k.length > 28 ? 12.9 : 14}px`); for (let i = 0; i < 3; i++) a += at(x + 264 + i * 34, y + 10, 1, 0, ink(kare(6.6, 6.6), 1.8, PEN.ink, true)); y += 23.4; });
    y += bos;
  });
  return y;
};
const y1 = kol(46, 150, '9. sınıf', sol, 9, PEN.lime), y2 = kol(416, 150, '10. sınıf', sag, 26, PEN.yellow);
console.log(y1, y2);
a += ink([[397, 168], [395, 400], [399, 700], [396, y1 - 10]], 2, '#aab2d2');
const n = y2 + 4; t += T(434, n + 12, 300, '<b>Nereden başlasam?</b> Hareket ve kuvvet ile enerji birbirinin devamıdır, arka arkaya çalış. Elektrostatiği bitirince elektriğe geç.');
a += ink([[424, n], [585, n - 4], [744, n], [752, n + 50], [745, n + 100], [585, n + 103], [424, n + 100], [416, n + 50]], 2.6, PEN.pink, true);
yaz(path.join(__dirname, '../tyt-fizik.html'), 'TYT Fizik Konuları 2027', 'Konu listesi: MEB, 2027 YKS kazanım belgesi (17 Aralık 2026), 9 ve 10. sınıf', [[a, t]]);
