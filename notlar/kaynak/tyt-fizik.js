const K = require('./kalem'), path = require('path'); const { PEN, ink, blob, shape, dot, swipe, line, arrow, at, r, seed, fill } = K;
const { T, yaz } = require('./sayfa');
seed(71);
const { kare, D } = require('./simge'), dagilim = require('./dagilim');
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
yaz(path.join(__dirname, '../tyt-fizik.html'), 'TYT Fizik Konuları 2027', 'Konu listesi: MEB, 2027 YKS kazanım belgesi (17 Aralık 2026), 9 ve 10. sınıf', [[a, t], dagilim({ sinav: 'TYT Fizik', renk: PEN.purple, soru: 7, U: [
  ['Fizik bilimine giriş', PEN.purple, [[], [], []]],
  ['Madde ve özellikleri', PEN.brown, [['Özkütle'], [], ['Özkütle ve kütle']]],
  ['Hareket ve kuvvet', PEN.red, [['Sürtünme kuvveti'], ['Net kuvvet', 'Ortalama hız'], ['Yer değiştirme']]],
  ['Enerji', PEN.yellow, [[], [], []]],
  ['Isı ve sıcaklık', PEN.orange, [['Isıl denge'], ['Öz ısı ve ısı sığası'], ['Isıl denge']]],
  ['Elektrostatik', PEN.pink, [[], ['Elektriklenme'], ['Elektroskop']]],
  ['Elektrik ve manyetizma', PEN.red, [['Ampullerin gücü'], [], []]],
  ['Basınç ve kaldırma', PEN.sky, [['Kaldırma kuvveti'], ['Yüzme ve batma'], ['Yüzme ve batma']]],
  ['Dalgalar', PEN.teal, [['Yay dalgası'], ['Su dalgası'], ['Su dalgası']]],
  ['Optik', PEN.green, [['Mercek ve renk'], ['Kırılma'], ['Aynalar']]]],
  notlar: ['<b>Her yıl birer soru:</b> Isı ve sıcaklık, kaldırma kuvveti, dalgalar ve optik üç yılda da sorulmuş. Yedi sorunun dördü bunlardan geldi.', '<b>Enerjiyi atlama:</b> Üç yıldır soru çıkmamış olması 2027’de de çıkmayacağını göstermez. Bu tablo yalnızca geçmişi anlatır.'] })]);
