// Not sayfası kurucusu: çizim (p.a) ve metin (p.t) aynı nesnede birikir
const K = require('./kalem'); const { PEN, ink, blob, dot, swipe, line, arrow, r, seed, fill } = K; const { T } = require('./sayfa');
// Kenarları eşit aralıkla böler: köşe keskin kalır, çizgi hafif oynar
const kose = (p, z = false, j = .5) => { const o = []; for (let i = 0; i < p.length - (z ? 0 : 1); i++) { const v = p[i], w = p[(i + 1) % p.length], n = Math.max(2, Math.round(Math.hypot(w[0] - v[0], w[1] - v[1]) / 9)); for (let q = 0; q < n; q++) { const e = q ? j : 0; o.push([v[0] + (w[0] - v[0]) * q / n + r(-e, e), v[1] + (w[1] - v[1]) * q / n + r(-e, e)]); } } if (!z) o.push(p[p.length - 1]); return o; };
const box = (x, y, w, h, j = .7) => kose([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true, j);
class Sayfa {
  constructor(n) { seed(n); this.a = ''; this.t = ''; }
  c(...g) { this.a += g.join(''); return this; }
  y(...q) { this.t += T(...q); return this; }
  H(x, y, s, c, o = .42) { return this.c(swipe(x - 4, y + 6, Math.max(s.length * 12.7 + 12, s.length < 11 ? s.length * 14.5 + 10 : 0), 26, c, o)).y(x, y, 700, `<h2>${s}</h2>`); }
  baslik(h, c, w) { this.t += `<h1 class="t h1b" style="left:42px;top:34px;width:720px"><span style="color:${c}">${h}</span></h1>`; return this.c(ink([[48, 106], [w * .35, 101], [w * .7, 108], [w, 103]], 4.6, PEN.yellow)); }
  kapak(ust, h, c, w, px = 69) { this.y(46, 40, 500, ust, 'small'); this.t += `<h1 class="t" style="left:42px;top:58px;width:720px;font-size:${px}px"><span style="color:${c}">${h}</span></h1>`; return this.c(ink([[48, 158], [w * .35, 152], [w * .7, 160], [w, 154]], 5, PEN.teal), ink([[80, 169], [w * .5, 164], [w * .85, 169]], 3.4, PEN.teal)); }
  not(x, y, w, h, html, c) { return this.y(x + 16, y + 11, w - 30, html).c(ink([[x + 8, y], [x + w / 2, y - 4], [x + w - 8, y], [x + w, y + h / 2], [x + w - 7, y + h], [x + w / 2, y + h + 3], [x + 8, y + h], [x, y + h / 2]], 2.6, c, true)); }
  et(x, y, w, h, to, from) { this.y(x, y, w, h, 'lab'); return to ? this.c(ink([from, [(from[0] + to[0]) / 2 + 2, (from[1] + to[1]) / 2 - 3], to], 1.8)) : this; }
  kap(x, y, w, h, su, c = PEN.sky, o = .3) { const s = y + su; return this.c(fill(kose([[x, s], [x + w, s], [x + w, y + h], [x, y + h]], true), c, { o, w: 11, a: -12, shift: 0 }), ink([[x, s], [x + w * .25, s - 3], [x + w * .5, s + 2], [x + w * .75, s - 3], [x + w, s]], 2.6, '#2b8fd6'), ink(kose([[x - 2, y], [x - 1, y + h], [x + w + 1, y + h], [x + w + 2, y]]), 4.2)); }
  no(x, y, n, c) { return this.c(ink(blob(x, y, 12, 12, .05, 9), 2.6, c, true)).y(x - 6, y - 10, 20, `<b>${n}</b>`); }
  yildiz(x, y, c) { return this.c(...[0, 60, 120].map(d => { const z = d * Math.PI / 180, X = Math.cos(z) * 9, Y = Math.sin(z) * 9; return line(x - X, y - Y, x + X, y + Y, 3.6, c, .6); })); }
  ok(x1, y1, x2, y2, w, c, h) { return this.c(arrow([[x1, y1], [(x1 + x2) / 2 + .5, (y1 + y2) / 2 + .3], [x2, y2]], w, c, h)); }
  sorular(y, qs, cevap, ilk = 1, alt = 942) { const R = [PEN.red, PEN.orange, PEN.green, PEN.teal, PEN.purple];
    qs.forEach(([q, n], i) => { this.no(60, y + 11, i + ilk, R[i % 5]).y(88, y, 660, q); const e = y + n * 19; this.c(line(90, e + 30, 746, e + 30, 1, '#9aa3c4', .6)); y = e + 47; });
    this.c(line(46, alt, 748, alt, 1.6, PEN.ink, 2)).y(46, alt + 12, 702, `<b>Cevaplar</b> ${cevap}`, 'ans', 'transform:rotate(180deg)'); this.son = y; return this; }
}
module.exports = { Sayfa, kose, box };
