// Çizimlerde tekrar kullanılan küçük parçalar
const K = require('../kalem'), { PEN, ink, shape, blob, dot, line, arrow, at, fill, r } = K, { kose, box } = require('../yardim');
const MAVI = '#2b8fd6', GRI = '#aab2d2', TEN = '#f3c9a5';
// Çizim içi yazı. o: ortala, s: boyut, c: renk, k: kalın
const Y = (x, y, s, { b = 13.4, c = PEN.ink, k = 0, o = 1 } = {}) => `<text x="${x}" y="${y}" font-size="${b}" font-weight="${k ? 760 : 460}" fill="${c}" text-anchor="${o === 1 ? 'middle' : o === 2 ? 'end' : 'start'}">${s}</text>`;
const ok = (x1, y1, x2, y2, c = PEN.ink, w = 3, h = 10) => arrow([[x1, y1], [(x1 + x2) / 2 + .5, (y1 + y2) / 2 + .5], [x2, y2]], w, c, h);
const egri = (p, c = PEN.ink, w = 3, h = 10) => arrow(p, w, c, h);
const kutu = (x, y, w, h, c, o = .45, k = 2.8) => shape(box(x, y, w, h), c, k, { o });
const cok = (p, c, o = .45, w = 2.8) => shape(kose(p, true), c, w, { o });
const yuv = (x, y, a, b, c, o = .45, w = 2.8, j = .02) => shape(blob(x, y, a, b, j, 13), c, w, { o });
const zemin = (x1, x2, y, c = PEN.ink) => line(x1, y, x2, y, 3.2, c, .8);
const gunes = (x, y, k = 20) => yuv(x, y, k, k, PEN.yellow, .7) + Array.from({ length: 8 }, (_, i) => { const q = i * Math.PI / 4; return line(x + Math.cos(q) * k * 1.35, y + Math.sin(q) * k * 1.35, x + Math.cos(q) * k * 1.75, y + Math.sin(q) * k * 1.75, 3, PEN.orange, .4); }).join('');
const dunya = (x, y, k) => yuv(x, y, k, k, PEN.sky, .5) + fill([[x - k * .6, y - k * .4], [x - k * .1, y - k * .65], [x + k * .1, y - k * .2], [x - k * .3, y + k * .15]], PEN.green, { o: .8, w: 6 }) + fill([[x + k * .1, y + k * .2], [x + k * .6, y], [x + k * .5, y + k * .5], [x + k * .1, y + k * .65]], PEN.green, { o: .8, w: 6 });
const yildiz = (x, y, k, c = PEN.yellow) => shape(Array.from({ length: 10 }, (_, i) => { const q = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? k * .5 : k; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }), c, 2.2, { o: .7, w: 6 });
const alev = (x, y, k = 1) => at(x, y, k, 0, shape([[2, -36], [6, -24], [15, -14], [17, -1], [9, 6], [-9, 6], [-17, -1], [-14, -15], [-5, -22]], PEN.orange, 2.4, { o: .75 }) + shape([[0, -14], [6, -4], [4, 4], [-5, 4], [-6, -4]], PEN.yellow, 1.4, { o: .9, w: 5 }));
const buhar = (x, y, c = PEN.red) => ink([[x, y], [x + 5, y - 8], [x - 3, y - 17], [x + 3, y - 27]], 2.6, c);
// Basit insan: ayak ucu (x, y); el: ellerin ucu
const insan = (x, y, c = PEN.sky, { el = [[14, -34], [-14, -34]], ayak = [-9, 9], k = 1, yat = 0 } = {}) => at(x, y, k, yat, ink([[0, -34], [ayak[0] / 2, -17], [ayak[0], 0]], 4) + ink([[0, -34], [ayak[1] / 2, -17], [ayak[1], 0]], 4) + el.map(([a, b]) => ink([[0, -58], [a / 2, (-58 + b) / 2 + 3], [a, b]], 3.6)).join('') + shape(box(-9, -64, 18, 32), c, 2.4, { o: .6, w: 7 }) + shape(blob(0, -77, 11, 12, .02, 10), TEN, 2.4, { o: .5 }));
const termo = (x, y, h, d, c = PEN.red) => shape(kose([[x - 6, y - h], [x - 3, y - h - 5], [x + 3, y - h - 5], [x + 6, y - h], [x + 6, y - 6], [x - 6, y - 6]], true, .2), '#fff', 2.4, { o: 0 }) + shape(blob(x, y, 11, 11, .02, 10), c, 2.4, { o: .8 }) + line(x, y - 4, x, y - 10 - (h - 14) * d, 5, c, .2);
const kap = (x, y, w, h, su, c = PEN.sky, o = .3) => { const s = y + su; return fill(kose([[x, s], [x + w, s], [x + w, y + h], [x, y + h]], true), c, { o, w: 11, a: -12, shift: 0 }) + ink([[x, s], [x + w * .25, s - 3], [x + w * .5, s + 2], [x + w * .75, s - 3], [x + w, s]], 2.6, MAVI) + ink(kose([[x - 2, y], [x - 1, y + h], [x + w + 1, y + h], [x + w + 2, y]]), 4.2); };
const agac = (x, y, k = 1) => at(x, y, k, 0, cok([[-5, 0], [-4, -34], [4, -34], [5, 0]], PEN.brown, .6, 2.4) + yuv(0, -50, 25, 23, PEN.green, .55, 2.6, .06));
const ot = (x, y, k = 1) => at(x, y, k, 0, [[-12, -20], [-5, -30], [2, -26], [9, -31], [15, -18]].map(([a, b]) => ink([[a * .3, 0], [a * .7, b * .6], [a, b]], 3.6, PEN.green)).join(''));
const kesik = (x1, y1, x2, y2, c = GRI, w = 2.2, n = 8) => { let o = ''; for (let i = 0; i < n; i++) { const a = i / n, e = (i + .55) / n; o += line(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a, x1 + (x2 - x1) * e, y1 + (y2 - y1) * e, w, c, .3); } return o; };
const cember = (x, y, a, b = a, c = GRI, w = 2) => ink(blob(x, y, a, b, .008, 18), w, c, true);
module.exports = { ...K, kose, box, MAVI, GRI, TEN, Y, ok, egri, kutu, cok, yuv, zemin, gunes, dunya, yildiz, alev, buhar, insan, termo, kap, agac, ot, kesik, cember };
