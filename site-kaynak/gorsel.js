// Notlardaki çizimleri zeminsiz görsel olarak keser, siteye özel kalemleri çizer
// Önce "npm run notlar" çalışmalı: görseller notların HTML'inden kesilir
const { chromium } = require('playwright-core'), fs = require('fs'), path = require('path'), sharp = require('sharp'); const K = require('../notlar/kaynak/kalem'); const { PEN, shape, ink, line, seed, swipe, fill, white, r } = K;
const OUT = path.join(__dirname, 'a/'), NOT = path.join(__dirname, '../notlar'), boyut = {};
const yaz = async (n, buf, kes) => { let r = sharp(buf); if (kes) r = r.trim({ background: '#00000000', threshold: 0 }); else if (/-\d$/.test(n)) r = r.resize(1000, 1414, { fit: 'fill' }).flatten({ background: '#fff' }); const i = await r.webp({ quality: 84 }).toFile(OUT + n + '.webp'); boyut[n] = [i.width, i.height]; };
const kalem = c => { // uç solda, gövde sağa uzanır
  seed(11); const g = [];
  g.push(shape([[8, 52], [24, 44], [42, 42], [42, 66], [24, 62]], c, 3, { o: .95 }));
  g.push(shape([[40, 38], [70, 26], [96, 22], [96, 88], [70, 82], [40, 70]], '#c9cfe4', 3.4, { o: .5 }));
  g.push(shape([[94, 14], [200, 11], [400, 12], [560, 12], [566, 54], [560, 98], [400, 99], [200, 98], [94, 96], [91, 55]], c, 4.2, { o: .8, a: 4, w: 14 }));
  g.push(ink([[120, 30], [260, 27], [420, 29], [520, 28]], 6, '#ffffff'));
  g.push(line(470, 14, 470, 97, 3.4, PEN.ink, 1));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="572" height="110" viewBox="0 0 572 110">${g.join('')}</svg>`; };
(async () => { const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' });
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  for (const [f, k] of [['basinc', { raptiye: [0, 482, 84, 262, 240], tugla: [0, 40, 588, 370, 222], sivi: [1, 60, 138, 346, 292], kaplar: [1, 44, 528, 440, 146], cenderesi: [1, 60, 764, 348, 254], torricelli: [2, 52, 224, 314, 384], dag: [2, 42, 660, 362, 188], pipet: [2, 60, 906, 92, 158], vantuz: [2, 406, 920, 92, 144] }], ['hucre', {}], ['kaldirma', {}], ['tyt-fizik', {}], ['isik', {}], ['madde', {}], ['gece7', {}]]) {
    await p.goto('file://' + path.join(NOT, f + '.html')); await p.evaluate(() => document.fonts.ready);
    for (const [i, s] of (await p.$$('section')).entries()) await yaz(`${f}-${i + 1}`, await s.screenshot());
    await p.addStyleTag({ content: 'section,html,body{background:none!important}section h1,section .foot{visibility:hidden}' });
    for (const [n, [s, x, y, w, h]] of Object.entries(k)) await yaz(n, await p.screenshot({ clip: { x, y: y + s * 1122.5, width: w, height: h }, omitBackground: true, fullPage: true }), true);
  }
  for (const [n, c] of Object.entries({ mor: PEN.purple, yesil: PEN.green, turuncu: PEN.orange, kirmizi: PEN.red })) { await p.setContent(`<body style="margin:0">${kalem(c)}`); await yaz('kalem-' + n, await (await p.$('svg')).screenshot({ omitBackground: true })); }
  fs.writeFileSync(path.join(__dirname, 'boyut.json'), JSON.stringify(boyut, null, 1)); await b.close(); })();
