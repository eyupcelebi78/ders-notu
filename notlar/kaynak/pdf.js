// Notları üretir: her kaynak dosya ../<ad>.html yazar, Chrome onu PDF yapar
// Kullanım: node pdf.js (hepsi) ya da node pdf.js basinc
const { execFileSync } = require('child_process'), path = require('path'), { chromium } = require('playwright-core');
const NOT = { basinc: '9-sinif-fizik-basinc-ders-notu', kaldirma: '9-sinif-fizik-kaldirma-kuvveti-ders-notu', hucre: 'hucre-ve-organeller-9-sinif-biyoloji-ders-notu', 'tyt-fizik': 'tyt-fizik-konulari-2027', 'ayt-fizik': 'ayt-fizik-konulari-2027', msu: 'msu-konulari-ve-soru-dagilimi-2027', isik: '7-sinif-fen-isigin-kirilmasi-ve-mercekler-ders-notu', madde: '7-sinif-fen-maddenin-dogasina-yolculuk-ders-notu', gece7: '7-sinif-fen-2-donem-1-yazili-gecesi-notu', gece8: '8-sinif-fen-2-donem-1-yazili-gecesi-notu', sayac: 'yks-geri-sayim-takvimi-2027' };
const M = require('./metinden'); for (const k of M.adlar()) NOT[k] = require('./cizim/' + k).pdf; // metni icerik/ klasöründen gelen notlar
const istenen = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }), p = await b.newPage();
  for (const k of istenen.length ? istenen : Object.keys(NOT)) {
    if (M.adlar().includes(k)) await M.kur(k, p); else execFileSync(process.execPath, [path.join(__dirname, k + '.js')], { stdio: 'inherit' });
    await p.goto('file://' + path.join(__dirname, '..', k + '.html')); await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(__dirname, '../pdf', NOT[k] + '.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    console.log('hazır:', NOT[k] + '.pdf');
  }
  await b.close();
})();
