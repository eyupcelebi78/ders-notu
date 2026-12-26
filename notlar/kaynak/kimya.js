// Atom, molekül ve element verileri
const { PEN, ink, blob, shape, dot, line, r } = require('./kalem');
const RENK = { H: '#dfe6f5', O: PEN.red, C: '#6f7890', N: '#3f7fe0', Cl: PEN.green, S: PEN.yellow, Na: PEN.purple };
// atomlar: [sembol, dx, dy, yarıçap]; bağlar arkada çizilir
const molekul = (p, x, y, at, bag = [], yazi = 15) => { bag.forEach(([i, j, n = 1]) => { for (let k = 0; k < n; k++) { const d = (k - (n - 1) / 2) * 7; p.c(line(x + at[i][1], y + at[i][2] + d, x + at[j][1], y + at[j][2] + d, 4, PEN.ink, .5)); } }); at.forEach(([s, dx, dy, R]) => p.c(shape(blob(x + dx, y + dy, R, R, .02, 11), RENK[s], 2.6, { o: .55, w: 7 })).y(x + dx - 20, y + dy - 10, 40, `<b>${s}</b>`, 'c', `font-size:${yazi}px`)); };
const katman = (x, y, R, n, faz = 0, c = '#2b8fd6', k = 5) => ink(blob(x, y, R, R, .008, 16), 1.8, '#7c86ad', true) + Array.from({ length: n }, (_, i) => { const q = faz + i * 6.2832 / n; return dot(x + R * Math.cos(q), y + R * Math.sin(q), k, c); }).join('');
const EL = [[1, 'H', 'Hidrojen', 1, 1], [2, 'He', 'Helyum', 1, 8], [3, 'Li', 'Lityum', 2, 1], [4, 'Be', 'Berilyum', 2, 2], [5, 'B', 'Bor', 2, 3], [6, 'C', 'Karbon', 2, 4], [7, 'N', 'Azot', 2, 5], [8, 'O', 'Oksijen', 2, 6], [9, 'F', 'Flor', 2, 7], [10, 'Ne', 'Neon', 2, 8], [11, 'Na', 'Sodyum', 3, 1], [12, 'Mg', 'Magnezyum', 3, 2], [13, 'Al', 'Alüminyum', 3, 3], [14, 'Si', 'Silisyum', 3, 4], [15, 'P', 'Fosfor', 3, 5], [16, 'S', 'Kükürt', 3, 6], [17, 'Cl', 'Klor', 3, 7], [18, 'Ar', 'Argon', 3, 8]];
const GRUP = [PEN.red, PEN.orange, PEN.yellow, PEN.lime, PEN.green, PEN.teal, PEN.sky, PEN.purple];
module.exports = { RENK, molekul, katman, EL, GRUP };
