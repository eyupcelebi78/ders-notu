// Notlardaki çizimleri zeminsiz görsel olarak keser, siteye özel kalemleri çizer
// Önce "npm run notlar" çalışmalı: görseller notların HTML'inden kesilir
// Tek notu kesmek için: npm run gorsel -- tyt-fizik
const { chromium } = require('playwright-core'), fs = require('fs'), path = require('path'), sharp = require('sharp'); const K = require('../notlar/kaynak/kalem'); const { PEN, shape, ink, line, seed, swipe, fill, white, r } = K;
const OUT = path.join(__dirname, 'a/'), NOT = path.join(__dirname, '../notlar'), istenen = process.argv.slice(2), boyut = istenen.length ? JSON.parse(fs.readFileSync(path.join(__dirname, 'boyut.json'))) : {};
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
  for (const [f, k, buyut = 2] of [['basinc', { raptiye: [0, 482, 84, 262, 240], tugla: [0, 40, 588, 370, 222], sivi: [1, 60, 138, 346, 292], kaplar: [1, 44, 528, 440, 146], cenderesi: [1, 60, 764, 348, 254], torricelli: [2, 52, 224, 314, 384], dag: [2, 42, 660, 362, 188], pipet: [2, 60, 906, 92, 158], vantuz: [2, 406, 920, 92, 144] }], ['hucre', {}], ['kaldirma', { 'kal-olcum': [0, 60, 316, 330, 304], 'kal-kaynak': [0, 56, 690, 330, 270], 'kal-batan': [1, 50, 286, 350, 150], 'kal-yogunluk': [1, 50, 494, 350, 162], 'kal-arsimet': [1, 56, 706, 290, 194], 'kal-yuzer': [2, 48, 206, 212, 230], 'kal-askida': [2, 290, 206, 212, 230], 'kal-batar': [2, 532, 206, 212, 230], 'kal-gemi': [2, 40, 636, 194, 118], 'kal-denizalti': [2, 424, 630, 164, 124], 'kal-balon': [2, 64, 784, 156, 160], 'kal-yelek': [2, 446, 792, 118, 136], 'kal-boru': [3, 52, 262, 692, 286, true], 'kal-cati': [3, 48, 767, 192, 147, true], 'kal-kagit': [3, 292, 776, 164, 142], 'kal-araclar': [3, 534, 776, 216, 144] }], ['tyt-fizik', { 'tyt-atom': [0, 47, 195, 46, 48], 'tyt-kap': [0, 47, 342, 46, 48], 'tyt-araba': [0, 47, 465, 46, 48], 'tyt-simsek': [0, 47, 611, 46, 48], 'tyt-termometre': [0, 47, 781, 46, 48], 'tyt-yuk': [0, 47, 951, 46, 48], 'tyt-miknatis': [0, 417, 195, 46, 48], 'tyt-yuzen': [0, 417, 359, 46, 48], 'tyt-dalga': [0, 417, 475, 46, 48], 'tyt-mercek': [0, 417, 662, 46, 48] }, 4], ['isik', { 'isik-bardak': [0, 556, 130, 170, 212, 'tek'], 'isik-resim': [0, 56, 406, 340, 312], 'isik-hiz': [0, 408, 786, 366, 124], 'isik-yoguna': [1, 42, 172, 208, 208], 'isik-yogundan': [1, 290, 172, 208, 208], 'isik-dik': [1, 538, 172, 208, 208], 'isik-havuz': [1, 48, 617, 334, 292], 'isik-prizma': [1, 50, 968, 326, 106], 'isik-ince': [2, 46, 186, 326, 197], 'isik-kalin': [2, 416, 176, 334, 210], 'isik-buyutec': [2, 56, 536, 112, 120], 'isik-gozluk': [2, 404, 550, 152, 66], 'isik-sise': [2, 44, 842, 330, 170] }], ['madde', {}], ['gece7', {}]].filter(([f]) => !istenen.length || istenen.includes(f))) {
    const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: buyut }); // küçük çizimler daha yakından çekilir
    await p.goto('file://' + path.join(NOT, f + '.html')); await p.evaluate(() => document.fonts.ready);
    for (const [i, s] of (await p.$$('section')).entries()) await yaz(`${f}-${i + 1}`, await s.screenshot());
    await p.addStyleTag({ content: 'section,html,body{background:none!important}section h1,section .foot{visibility:hidden}' });
    for (const [n, [s, x, y, w, h, yazisiz]] of Object.entries(k)) { // true: çizimdeki yazıları gizler. 'tek': ayrıca ortası kesimin dışında kalan çizgileri ve çizgi ucu noktalarını gizler
      await p.evaluate(([g, x, y, w, h]) => {
        document.querySelectorAll('.t').forEach(e => e.style.opacity = g ? 0 : '');
        document.querySelectorAll('section > svg > *').forEach(e => { e.style.visibility = ''; if (g !== 'tek') return; const b = e.getBoundingClientRect(), X = b.x + scrollX + b.width / 2, Y = b.y + scrollY + b.height / 2; if (Math.max(b.width, b.height) < 9 || X < x || X > x + w || Y < y || Y > y + h) e.style.visibility = 'hidden'; });
      }, [yazisiz, x, y + s * 1122.5, w, h]);
      await yaz(n, await p.screenshot({ clip: { x, y: y + s * 1122.5, width: w, height: h }, omitBackground: true, fullPage: true }), true); }
    await p.close();
  }
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  if (!istenen.length) for (const [n, c] of Object.entries({ mor: PEN.purple, yesil: PEN.green, turuncu: PEN.orange, kirmizi: PEN.red })) { await p.setContent(`<body style="margin:0">${kalem(c)}`); await yaz('kalem-' + n, await (await p.$('svg')).screenshot({ omitBackground: true })); }
  fs.writeFileSync(path.join(__dirname, 'boyut.json'), JSON.stringify(boyut, null, 1)); await b.close(); await require('./kucult')(); })();
