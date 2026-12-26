// Keçeli kalem çizim kiti: her şey vektör çizilir, PDF'te metin seçilebilir kalır.
let s = 7;
const seed = n => { s = n; };
const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
const r = (a, b) => a + (b - a) * rnd();
const f = n => n.toFixed(1);
let uid = 0;
const PEN = { ink:'#20295c', red:'#e23b3b', orange:'#f5862a', yellow:'#f7c51e', green:'#37a34a', lime:'#9ccb3b',
  teal:'#17a9b3', sky:'#55b4ee', purple:'#8257c2', pink:'#ec5fa0', brown:'#a8693f' };

// Catmull-Rom örnekleme
function spline(p, closed, step = 7) {
  const n = p.length, out = [], g = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    const k = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let j = 0; j < k; j++) {
      const t = j / k, q = m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3);
      out.push([q(0), q(1)]);
    }
  }
  if (!closed) out.push(p[n - 1]);
  return out;
}
const poly = (p, z = true) => 'M' + p.map(q => f(q[0]) + ' ' + f(q[1])).join('L') + (z ? 'Z' : '');

// Mürekkep çizgisi: kalınlığı oynar, uçta mürekkep birikir, kapalı şekilde uç üste biner
function ink(p, w = 2.6, c = PEN.ink, closed = false) {
  let q = spline(p, closed);
  if (closed) q = q.concat(q.slice(0, Math.min(4, q.length)));
  const L = [], R = [], ph = r(0, 9);
  q.forEach((a, i) => {
    const b = q[Math.min(q.length - 1, i + 1)], d = q[Math.max(0, i - 1)];
    const h = Math.hypot(b[0] - d[0], b[1] - d[1]) || 1, nx = -(b[1] - d[1]) / h, ny = (b[0] - d[0]) / h;
    const k = w / 2 * (1 + .16 * Math.sin(i * .37 + ph) + r(-.07, .07));
    L.push([a[0] + nx * k, a[1] + ny * k]); R.unshift([a[0] - nx * k, a[1] - ny * k]);
  });
  const e = q[q.length - 1];
  return `<path d="${poly(L.concat(R))}" fill="${c}"/><circle cx="${f(q[0][0])}" cy="${f(q[0][1])}" r="${f(w * .55)}" fill="${c}"/><circle cx="${f(e[0])}" cy="${f(e[1])}" r="${f(w * .62)}" fill="${c}"/>`;
}
// Boyama: yan yana keçeli kalem darbeleri, üst üste gelen yer koyulaşır
function fill(p, c, { a = -28, w = 9, o = .42, shift = 1.6 } = {}) {
  const q = spline(p, true), xs = q.map(v => v[0]), ys = q.map(v => v[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + w, id = 'k' + (++uid);
  const t = a * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t);
  let o1 = '';
  for (let d = -R; d < R; d += w * .8) {
    const j = r(-1.2, 1.2), mx = cx - uy * (d + j), my = cy + ux * (d + j), b = r(-2, 2);
    o1 += `M${f(mx - ux * R)} ${f(my - uy * R)}Q${f(mx - uy * b)} ${f(my + ux * b)} ${f(mx + ux * R)} ${f(my + uy * R)}`;
  }
  // her darbe ayrı path ki örtüşme görünsün
  const st = o1.split('M').filter(Boolean).map(d => `<path d="M${d}"/>`).join('');
  return `<clipPath id="${id}"><path d="${poly(q)}" transform="translate(${shift} ${shift * .7})"/></clipPath><g clip-path="url(#${id})"><path d="${poly(q)}" transform="translate(${shift} ${shift * .7})" fill="${c}" fill-opacity="${o * .55}"/><g fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" style="mix-blend-mode:multiply">${st}</g></g>`;
}
const white = p => `<path d="${poly(spline(p, true))}" fill="#fff"/>`;
const blob = (cx, cy, rx, ry, j = .035, n = 12, rot = 0) => Array.from({ length: n }, (_, i) => {
  const t = i / n * 6.2832, k = 1 + r(-j, j), x = Math.cos(t) * rx * k, y = Math.sin(t) * ry * k;
  return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)];
});
const shape = (p, c, w = 2.6, o = {}) => white(p) + fill(p, c, o) + ink(p, w, PEN.ink, true);
const dot = (x, y, k, c) => `<path d="${poly(spline(blob(x, y, k, k, .12, 7), true, 2))}" fill="${c}"/>`;
// Fosforlu kalem darbesi
function swipe(x, y, w, h, c, o = .38) {
  const n = Math.max(3, Math.round(w / 40)), T = [], B = [], tilt = r(-1.5, 1.5);
  for (let i = 0; i <= n; i++) { T.push([x + w * i / n, y + r(-1.3, 1.3) + tilt * i / n]); B.unshift([x + w * i / n + (i == n ? r(-5, 5) : i == 0 ? r(-5, 5) : 0), y + h + r(-1.3, 1.3) + tilt * i / n]); }
  return `<path d="${poly(spline(T, false).concat(spline(B, false)))}" fill="${c}" fill-opacity="${o}" style="mix-blend-mode:multiply"/>`;
}
const line = (x1, y1, x2, y2, w = 2, c = PEN.ink, bow = 4) => { const m = [(x1 + x2) / 2 + r(-bow, bow), (y1 + y2) / 2 + r(-bow, bow)]; return ink([[x1, y1], m, [x2, y2]], w, c); };
function arrow(p, w = 2.6, c = PEN.ink, h = 10) {
  const [a, b] = [p[p.length - 2], p[p.length - 1]], t = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const e = d => [b[0] + Math.cos(t + d) * h, b[1] + Math.sin(t + d) * h];
  return ink(p, w, c) + ink([e(2.55), b, e(-2.5)], w, c);
}
const at = (x, y, k, rot, g) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${g}</g>`;

// ---- Yapılar (hepsi 0,0 merkezli) ----
const O = {
  ribozom: () => shape(blob(0, 8, 24, 17), PEN.red, 2.6) + shape(blob(0, -13, 17, 11), PEN.red, 2.6, { o: .6, a: 20 }),
  sentrozom() {
    const barrel = (x, y, rot) => {
      const b = [[-27, -11], [0, -12], [27, -11], [29, 0], [27, 11], [0, 12], [-27, 11], [-29, 0]];
      return at(x, y, 1, rot, shape(b, PEN.brown, 2.4, { a: 90, w: 7 }) + [-5, 3].map(v => line(-24, v, 20, v, 1.3, PEN.ink, .6)).join('') + white(blob(26, 0, 6, 11, .02, 10)) + ink(blob(26, 0, 6, 11, .02, 10), 2, PEN.ink, true));
    };
    return barrel(-14, 13, 8) + barrel(20, -17, -80);
  },
  golgi() {
    let g = '';
    [[62, -26], [70, -11], [66, 4], [54, 19]].forEach(([w, y], i) => {
      const b = [[-w / 1.1, y - 7], [-w / 2, y + 1], [0, y + 4], [w / 2, y + 1], [w / 1.1, y - 7], [w, y - 2], [w / 1.1, y + 4], [w / 2, y + 11], [0, y + 14], [-w / 2, y + 11], [-w / 1.1, y + 4], [-w, y - 2]];
      g += shape(b, PEN.pink, 2.4, { a: 8, w: 7, o: .34 + i * .07 });
    });
    return g + [[-38, 44, 7], [-8, 49, 8], [26, 45, 6], [80, 17, 7]].map(([x, y, k]) => shape(blob(x, y, k, k, .05, 8), PEN.pink, 2)).join('');
  },
  lizozom: () => shape(blob(0, 0, 25, 24), PEN.lime, 2.6) + [[-9, -7], [6, -10], [12, 4], [-3, 5], [-12, 8], [4, 14]].map(([x, y]) => dot(x, y, 2.8, '#4d7a12')).join(''),
  peroksizom() { const k = [[-9, -7], [3, -10], [11, -2], [8, 9], [-5, 10]]; return shape(blob(0, 0, 24, 23), PEN.yellow, 2.6, { o: .55 }) + `<path d="${poly(k)}" fill="${PEN.orange}" stroke="${PEN.ink}" stroke-width="1.8" stroke-linejoin="round"/>` + line(-5, -3, 7, 4, 1.3, PEN.ink, .5); },
  koful: () => shape(blob(0, 0, 34, 28, .06), PEN.sky, 2.6, { o: .3 }) + ink([[-19, -8], [-13, -15], [-4, -18]], 2.6, '#fff'),
  mitokondri() {
    const o = blob(0, 0, 58, 29, .02, 14), n = blob(0, 0, 49, 21, .02, 14);
    const z = [[-45, 2]]; for (let i = 0; i < 8; i++) z.push([-37 + i * 10.6, i % 2 ? 13 : -13]); z.push([45, -1]);
    return shape(o, PEN.orange, 2.8, { o: .3 }) + fill(n, PEN.orange, { o: .5, w: 7 }) + ink(n, 1.7, PEN.ink, true) + ink(z, 4.6, PEN.red) ;
  },
  kloroplast() {
    const st = (x, y, n) => Array.from({ length: n }, (_, i) => shape(blob(x, y - i * 6.5, 11, 4, .03, 9), PEN.green, 1.6, { o: .75, w: 5, a: 4 })).join('');
    return shape(blob(0, 0, 62, 34, .02, 14), PEN.green, 2.8, { o: .24 }) + ink(blob(0, 0, 55, 27.5, .015, 14), 1.5, PEN.ink, true) + line(-34, 6, 34, 6, 2, '#23803a', 1) + st(-33, 12, 3) + st(-4, 17, 5) + st(28, 13, 4);
  },
  er() { // granüllü + granülsüz
    let g = '';
    [-26, -8, 10].forEach((y, i) => {
      const b = [[-64, y - 6], [-36, y - 2], [-6, y - 7], [14, y - 5], [18, y], [14, y + 6], [-6, y + 4], [-36, y + 9], [-64, y + 5], [-69, y]];
      g += shape(b, PEN.teal, 2.3, { a: 4, w: 7 });
      for (let x = -58; x < 12; x += 14) g += dot(x + r(-2, 2), y - 7 + 2 * Math.sin((x + 20) / 14), 3.2, PEN.red);
    });
    const tube = p => ink(p, 13, PEN.ink) + ink(p, 8.6, '#fff') + ink(p, 8.6, PEN.teal + '88');
    return tube([[24, -28], [40, -20], [36, -4], [54, 2], [48, 18], [66, 24]]) + tube([[46, -34], [62, -22], [60, -8], [74, 4]]) + g;
  },
  cekirdek() {
    let g = shape(blob(0, 0, 62, 60, .012, 14), PEN.purple, 3, { o: .3 }) + ink(blob(0, 0, 54, 52, .012, 14), 1.6, PEN.ink, true);
    for (let i = 0; i < 9; i++) { const t = i * .698 + .3; g += line(Math.cos(t) * 54.5, Math.sin(t) * 52.5, Math.cos(t) * 61, Math.sin(t) * 59, 5, '#e3d7f3', 0); }
    return g + ink([[-34, -12], [-24, -26], [-14, -14], [-4, -30], [8, -22]], 2.6, PEN.purple) + ink([[-32, 14], [-20, 6], [-16, 24], [-2, 28], [6, 38]], 2.6, PEN.purple) + ink([[26, -26], [34, -12], [26, 0], [38, 12]], 2.6, PEN.purple) + shape(blob(9, 6, 16, 15, .05, 9), PEN.purple, 2.2, { o: .75, w: 6 });
  },
};
module.exports = { seed, rnd, r, PEN, spline, ink, fill, white, blob, shape, dot, swipe, line, arrow, at, O, poly };
