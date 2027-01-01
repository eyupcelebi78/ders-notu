// Konu haritalarının soru dağılımı sayfaları: ünite x yıl tablosu ve konu konu yıllar
const { PEN, ink, swipe, line, at, shape } = require('./kalem'), { T } = require('./sayfa'), { kare } = require('./simge');
const YIL = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
// U: [ünite, renk, { konu: [yıl, yıl, ...] }]; yıl iki haneli, aynı yıldan iki soru varsa iki kez yazılır
const say = (u, y) => Object.values(u[2]).flat().filter(v => v === y - 2000).length, top = u => Object.values(u[2]).flat().length;
const kontrol = ({ sinav, soru, U }) => YIL.forEach(y => { const n = U.reduce((s, u) => s + say(u, y), 0); if (n !== soru) throw new Error(`${sinav} ${y}: ${n} soru, ${soru} olmalı`); });
const cerceve = (x, y, w, h, c) => ink([[x, y], [x + w / 2, y - 3], [x + w, y], [x + w + 3, y + h / 2], [x + w, y + h], [x + w / 2, y + h + 3], [x, y + h], [x - 3, y + h / 2]], 2.6, c, true);
const bas = (t, sinav, renk, s) => `<div class="t" style="left:42px;top:28px;width:720px;font-size:41px;line-height:60px;font-weight:800;white-space:nowrap"><span style="color:${renk}">${sinav}</span> <span style="color:${PEN.orange}">${s}</span></div>`;
const tablo = d => {
  kontrol(d); const { sinav, renk, soru, U, notlar } = d; let a = '', t = bas('', sinav, renk, 'Soru Dağılımı');
  a += ink([[48, 92], [220, 87], [430, 94], [690, 89]], 5, PEN.teal);
  t += T(46, 106, 700, `2018’den 2026’ya her yılın ${soru} fizik sorusunu ünitelere göre tek tek saydık.`, '', 'font-size:15.4px');
  const X = i => 250 + i * 49, SX = 696; let y = 150;
  t += T(46, y, 170, '<b>Ünite</b>', '', 'font-size:16px'); YIL.forEach((v, i) => t += T(X(i), y, 44, `<b>${v}</b>`, 'c', 'font-size:14.6px')); t += T(SX - 8, y, 66, '<b>toplam</b>', 'c', 'font-size:14.6px');
  y += 28; a += line(44, y, 752, y, 2.6); const h = Math.min(66, (770 - y) / U.length);
  U.forEach(u => { const [ad, c] = u, o = y + h / 2; a += swipe(42, o - 11, ad.length * 8.1 + 16, 22, c, .42); t += T(46, o - 10, 200, `<b>${ad}</b>`, '', 'font-size:14.4px;white-space:nowrap');
    YIL.forEach((v, i) => { const n = say(u, v); if (n) a += at(X(i) + 22, o, 1, 0, shape(kare(16, 15), c, 2, { o: .16 + .11 * Math.min(n, 5), w: 8 })); t += T(X(i), o - 10, 44, n ? `<b>${n}</b>` : '0', 'c', n ? 'font-size:17px' : 'font-size:13.4px;color:#8b94bd'); });
    t += T(SX, o - 10, 52, `<b>${top(u)}</b>`, 'c', 'font-size:19px'); y += h; a += line(44, y, 752, y, 1.2, '#aab2d2'); });
  t += T(46, y + 9, 170, '<b>Toplam</b>', '', 'font-size:15px'); YIL.forEach((v, i) => t += T(X(i), y + 9, 44, `${soru}`, 'c', 'font-size:15px')); t += T(SX, y + 9, 52, `<b>${soru * YIL.length}</b>`, 'c', 'font-size:17px');
  y += 58; const H = 108; notlar.forEach((n, i) => { const x = 50 + i * 366; t += T(x + 18, y + 13, 296, n, '', 'font-size:14.2px'); a += cerceve(x, y, 328, H, [PEN.green, PEN.pink][i]); });
  t += T(46, y + H + 14, 706, d.kaynak, '', 'font-size:12.4px;line-height:17px;color:#5b648f'); console.log(sinav, 'tablo sonu', y + H + 14 + 51);
  return [a, t];
};
const konular = d => {
  const { sinav, renk, U } = d; let a = '', t = bas('', sinav, renk, 'Konu Konu 9 Yıl');
  a += ink([[48, 92], [220, 87], [430, 94], [690, 89]], 5, PEN.teal);
  t += T(46, 106, 700, 'Hangi konu hangi yıl soruldu? 18 demek 2018 demek. İki kez yazan yılda iki soru var.', '', 'font-size:15px');
  const yuk = u => 34 + Object.values(u[2]).reduce((s, v) => s + (v.length > 5 ? 46 : 25), 0) + d.bos; const y0 = 146, toplam = U.reduce((s, u) => s + yuk(u), 0); let k = 0, y = y0;
  U.forEach(u => { if (!k && y - y0 + yuk(u) / 2 > toplam / 2) { k = 1; y = y0; } const x = 46 + k * 366, [ad, c, K] = u; a += swipe(x - 4, y + 2, 338, 24, c, .42); t += T(x, y + 4, 280, `<b>${ad}</b>`, '', 'font-size:16px') + T(x + 250, y + 4, 78, `${top(u)} soru`, '', 'font-size:13.4px;text-align:right'); y += 34;
    Object.entries(K).forEach(([n, v]) => { t += T(x, y, 206, n, '', `white-space:nowrap;font-size:13.6px;${v.length ? '' : 'color:#8b94bd'}`);
      v.forEach((q, i) => { const X = x + 206 + (i % 5) * 26, Y = y + 9 + Math.floor(i / 5) * 21; a += at(X + 11, Y, 1, 0, shape(kare(10.4, 8.6), c, 1.6, { o: .35, w: 6 })); t += T(X, Y - 9, 22, `<b>${q}</b>`, 'c', 'font-size:12.2px;line-height:18px'); });
      if (!v.length) t += T(x + 206, y, 60, 'yok', '', 'font-size:13px;color:#8b94bd'); y += v.length > 5 ? 46 : 25; }); y += d.bos; if (y > 1066) throw new Error('taştı ' + y); console.log(sinav, ad, Math.round(y)); });
  return [a, t];
};
module.exports = { YIL, say, top, sayfalar: d => [tablo(d), konular(d)] };
