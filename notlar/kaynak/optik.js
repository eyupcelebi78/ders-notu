// Işın, ortam ve mercek çizimleri
const { PEN, ink, shape, line, arrow, at, fill } = require('./kalem'); const { kose } = require('./yardim');
const GE = '#e07010', KI = PEN.red, NO = '#6b7499', A1 = '#0f8f98', A2 = PEN.purple;
const rad = d => d * Math.PI / 180;
// ok ucu ortada olan ışın
const isin = (x1, y1, x2, y2, c, w = 4, k = .58) => { const m = [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k]; return arrow([[x1, y1], [(x1 + m[0]) / 2, (y1 + m[1]) / 2], m], w, c, w * 2.8) + ink([m, [(m[0] + x2) / 2, (m[1] + y2) / 2], [x2, y2]], w, c); };
const kesik = (x1, y1, x2, y2, c = NO, w = 2, n = 9) => { const L = Math.hypot(x2 - x1, y2 - y1), k = Math.round(L / n / 1.8); let o = ''; for (let i = 0; i < k; i++) { const a = i / k, e = (i + .55) / k; o += line(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a, x1 + (x2 - x1) * e, y1 + (y2 - y1) * e, w, c, .3); } return o; };
const yay = (x, y, R, d0, d1, c, w = 3) => ink(Array.from({ length: 6 }, (_, i) => { const q = rad(d0 + (d1 - d0) * i / 5); return [x + R * Math.sin(q), y - R * Math.cos(q)]; }), w, c);
// İki ortam: üst/alt renk ve koyuluk, a1 gelme, a2 kırılma
const ortam = (x, y, W, H, ust, alt) => (ust ? fill(kose([[x - W, y - H], [x + W, y - H], [x + W, y], [x - W, y]], true), ust[0], { o: ust[1], w: 11, a: -10, shift: 0 }) : '') + (alt ? fill(kose([[x - W, y], [x + W, y], [x + W, y + H], [x - W, y + H]], true), alt[0], { o: alt[1], w: 11, a: -10, shift: 0 }) : '') + ink(kose([[x - W, y - H], [x + W, y - H], [x + W, y + H], [x - W, y + H]], true), 2.4, PEN.ink, true) + line(x - W, y, x + W, y, 3.6, PEN.ink, .6);
const kir = (x, y, R, a1, a2, w = 4) => kesik(x, y - R * 1.0, x, y + R * 1.0) + isin(x - R * Math.sin(rad(a1)), y - R * Math.cos(rad(a1)), x, y, GE, w) + isin(x, y, x + R * Math.sin(rad(a2)), y + R * Math.cos(rad(a2)), KI, w);
const SU = [PEN.sky, .32], CAM = [PEN.teal, .4], HAVA = null;
const ince = (h, e) => Array.from({ length: 16 }, (_, i) => { const q = i < 8 ? -1 + i / 4 : 1 - (i - 8) / 4, s = i < 8 ? 1 : -1; return [s * e * (1 - q * q), q * h]; });
const kalin = (h, a, e) => { const o = []; for (let i = 0; i <= 12; i++) { const q = -1 + i / 6; o.push([a + (e - a) * q * q, q * h]); } for (let i = 1; i < 5; i++) o.push([e - 2 * e * i / 5, h]); for (let i = 0; i <= 12; i++) { const q = 1 - i / 6; o.push([-a - (e - a) * q * q, q * h]); } for (let i = 1; i < 5; i++) o.push([-e + 2 * e * i / 5, -h]); return o; };
const mercek = (x, y, p, k = 1) => at(x, y, k, 0, shape(p, PEN.sky, 3, { o: .45 }));
module.exports = { GE, KI, NO, A1, A2, isin, kesik, yay, ortam, kir, SU, CAM, HAVA, ince, kalin, mercek };
