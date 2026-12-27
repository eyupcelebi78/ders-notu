// Konu haritalarının ikinci sayfası: ünitelere göre soru dağılımı tablosu
const { PEN, ink, swipe, line, at, shape } = require('./kalem'), { T } = require('./sayfa'), { kare } = require('./simge');
const YIL = [2024, 2025, 2026], X = [246, 404, 560], SX = 704;
module.exports = ({ sinav, renk, soru, U, notlar }) => {
  let a = '', t = '';
  YIL.forEach((y, i) => { const n = U.reduce((s, u) => s + u[2][i].length, 0); if (n !== soru) throw new Error(`${sinav} ${y}: ${n} soru, ${soru} olmalı`); });
  t += `<div class="t" style="left:42px;top:28px;width:720px;font-size:41px;line-height:60px;font-weight:800;white-space:nowrap"><span style="color:${renk}">${sinav}</span> <span style="color:${PEN.orange}">Soru Dağılımı</span></div>`;
  a += ink([[48, 92], [220, 87], [430, 94], [690, 89]], 5, PEN.teal);
  t += T(46, 106, 700, `Son üç yılın sınavlarında ${soru} fizik sorusunun hangi konulardan geldiğini tek tek saydık.`, '', 'font-size:15.4px');
  let y = 146;
  t += T(46, y, 170, '<b>Ünite</b>', '', 'font-size:16px'); YIL.forEach((v, i) => t += T(X[i], y, 140, `<b>${v}</b>`, '', 'font-size:16px')); t += T(SX - 6, y, 64, '<b>toplam</b>', 'c', 'font-size:16px');
  y += 28; a += line(44, y, 752, y, 2.6);
  const satir = U.map(u => Math.max(1, ...u[2].map(v => v.length))), bos = Math.min(44, (900 - y - satir.reduce((s, n) => s + n * 21, 0)) / U.length);
  U.forEach(([ad, c, v], i) => {
    const h = satir[i] * 21 + bos, top = y + bos / 2, n = v.flat().length;
    a += swipe(42, top, ad.length * 7.6 + 14, 21, c, .42); t += T(46, top + 1, 184, `<b>${ad}</b>`, '', 'font-size:14.4px;white-space:nowrap');
    v.forEach((L, j) => { L.length ? L.forEach((k, q) => { a += at(X[j] + 4, top + 10 + q * 21, 1, 0, shape(kare(4.4, 4.4), c, 1.6)); t += T(X[j] + 14, top + 1 + q * 21, 142, k, '', 'font-size:13px;white-space:nowrap'); }) : t += T(X[j] + 14, top + 1, 40, '0', '', 'font-size:13px;color:#8b94bd'); });
    t += T(SX, top + 1, 52, `<b>${n}</b>`, 'c', 'font-size:18px');
    y += h; a += line(44, y, 752, y, 1.2, '#aab2d2');
  });
  y += 20; const H = 104;
  notlar.forEach((n, i) => { const x = 50 + i * 366, w = 328; t += T(x + 18, y + 13, w - 34, n, '', 'font-size:14.2px'); a += ink([[x, y], [x + w / 2, y - 3], [x + w, y], [x + w + 3, y + H / 2], [x + w, y + H], [x + w / 2, y + H + 3], [x, y + H], [x - 3, y + H / 2]], 2.6, [PEN.green, PEN.pink][i], true); });
  t += T(46, y + H + 14, 706, 'Sayım: ÖSYM’nin yayımladığı 2024, 2025 ve 2026 temel soru kitapçıkları. Soruları ünitelere biz ayırdık; bir soru iki konuya değiyorsa ağır basan konuya yazdık.', '', 'font-size:12.4px;line-height:17px;color:#5b648f');
  console.log(sinav, 'tablo sonu', y + H + 48);
  return [a, t];
};
