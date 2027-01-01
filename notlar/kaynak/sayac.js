// Duvara asmalık YKS geri sayım takvimi: 1 Ocak'tan sınava her gün bir kutu, küçük sayı TYT'ye kalan gün
const path = require('path'), { PEN, ink, swipe, white, shape, blob, at } = require('./kalem'), { yaz } = require('./sayfa'), { Sayfa, box } = require('./yardim');
const YIL = 2027, gun = (a, g) => Date.UTC(YIL, a - 1, g) / 864e5, TYT = gun(6, 19), SON = gun(6, 20);
const AY = [['Ocak', PEN.sky, '#1f7fc0'], ['Şubat', PEN.purple, '#7447b5'], ['Mart', PEN.green, '#25803a'], ['Nisan', PEN.pink, '#c93a7e'], ['Mayıs', PEN.orange, '#c75f0c'], ['Haziran', PEN.red, '#c92f2f']];
const OZEL = { 100: 1, 50: 1, 30: 1, 7: 1 }, URL = 'https://kecelinot.com/yks-sayac/';
const W = 48, Hk = 44.5, p = new Sayfa(61);
const yildiz = k => Array.from({ length: 10 }, (_, i) => { const t = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? k * .5 : k; return [Math.cos(t) * q, Math.sin(t) * q]; });
p.y(42, 30, 560, `<span style="color:${PEN.red}">YKS’ye</span> <span style="color:${PEN.orange}">Geri Sayım</span> <span style="font-size:30px">2027</span>`, '', 'font-size:47px;line-height:60px;font-weight:800;white-space:nowrap');
p.c(ink([[48, 94], [200, 89], [380, 96], [560, 91]], 5, PEN.teal));
p.y(46, 104, 520, 'Her akşam o günün kutusunu boya. Küçük sayı TYT’ye kalan gündür.', '', 'font-size:14.4px');
// örnek kutular: boyanmış üç gün
[[622, PEN.lime, -4], [668, PEN.sky, 3], [714, PEN.pink, -2]].forEach(([x, c, d]) => p.c(at(x, 76, 1, d, shape(box(-20, -19, 40, 38, .6), c, 2.4, { o: .6, w: 7 }))));
p.y(600, 104, 138, 'boyanınca böyle', 'lab c');
const ust = [152, 152, 439, 439, 726, 726]; let kutu = 0;
AY.forEach(([ad, c, koyu], m) => {
  const X = 46 + (m % 2) * 366, Y = ust[m], ilk = (new Date(Date.UTC(YIL, m, 1)).getUTCDay() + 6) % 7, n = m === 5 ? 20 : new Date(Date.UTC(YIL, m + 1, 0)).getUTCDate();
  p.c(swipe(X - 2, Y + 3, ad.length * 13 + 16, 23, c, .45)).y(X + 4, Y - 1, 200, `<b>${ad}</b>`, '', 'font-size:21px;line-height:30px');
  ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].forEach((g, i) => p.y(X + i * W, Y + 29, W - 4, g, 'c', `font-size:12px;line-height:16px;color:${i > 4 ? koyu : '#5b648f'}`));
  for (let g = 1; g <= n; g++) {
    const k = ilk + g - 1, x = X + (k % 7) * W, y = Y + 48 + Math.floor(k / 7) * Hk, kalan = TYT - gun(m + 1, g), sinav = kalan <= 0, b = box(x, y, W - 5, Hk - 5, .6); kutu++;
    if (sinav) { p.c(shape(b, kalan ? PEN.orange : PEN.red, 3, { o: .42, w: 7 })).y(x, y + (kalan ? 0 : 2), W - 5, `<b>${g}</b>`, 'c', `font-size:${kalan ? 13 : 16}px;line-height:${kalan ? 16 : 19}px`).y(x, y + (kalan ? 15 : 20), W - 5, `<b>${kalan ? 'AYT<br>YDT' : 'TYT'}</b>`, 'c', `font-size:${kalan ? 10.5 : 13}px;line-height:${kalan ? 11 : 17}px`); continue; }
    p.c(white(b), ink(b, 1.9, OZEL[kalan] ? koyu : PEN.ink, true));
    if (OZEL[kalan]) p.c(ink(box(x + 3, y + 3, W - 11, Hk - 11, .5), 1.5, koyu, true));
    p.y(x + 6, y + 3, 24, `<b>${g}</b>`, '', 'font-size:15px').y(x, y + 19, W - 10 - (OZEL[kalan] ? 2 : 0), kalan, '', `font-size:${OZEL[kalan] ? 14 : 11.6}px;line-height:16px;text-align:right;white-space:nowrap;color:${koyu}${OZEL[kalan] ? ';font-weight:760' : ''}`);
  }
});
if (kutu !== SON - gun(1, 1) + 1) throw new Error('kutu sayısı ' + kutu);
// Haziran'ın altı: hedef
const hx = 412, hy = 920;
p.not(hx - 2, hy, 340, 116, '<b>Hedefim</b><br><br>Bölüm:', PEN.green);
p.y(hx + 14, hy + 79, 90, 'Üniversite:').c(ink([[hx + 66, hy + 64], [hx + 190, hy + 62], [hx + 318, hy + 64]], 1.4, '#9aa3c4'), ink([[hx + 92, hy + 96], [hx + 200, hy + 94], [hx + 318, hy + 96]], 1.4, '#9aa3c4'));
p.c(at(hx + 300, hy + 26, 1, 8, shape(yildiz(15), PEN.yellow, 2.2, { o: .8, w: 6 })));
p.y(46, 1054, 706, `TYT 19 Haziran Cumartesi, AYT ve YDT 20 Haziran Pazar. Başvuru 4 Şubat’ta başlıyor, 2 Mart’ta bitiyor.`, '', 'font-size:13px');
const link = s => `<a href="${URL}" style="color:#1f5fb0">${s}</a>`;
yaz(path.join(__dirname, '../sayac.html'), 'YKS Geri Sayım Takvimi 2027', `Tarihler: ÖSYM 2027 sınav takvimi · Canlı sayaç: ${link('<b>kecelinot.com/yks-sayac</b>')}`, [[p.a, p.t]]);
const fs = require('fs'), H = path.join(__dirname, '../sayac.html'); fs.writeFileSync(H, fs.readFileSync(H, 'utf8').replace('<span>1 / 1</span>', '')); // tek sayfa, numara gerekmez
console.log('kutu', kutu, 'ilk kutu', TYT - gun(1, 1));
