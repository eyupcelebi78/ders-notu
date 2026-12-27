// Bulunamayan adreslerde görünen sayfa (404.html)
const { C, ust, alt } = require('./ortak');
module.exports = site => ({
  yol: '/404.html', tur: 'website', baslik: 'Bu sayfa defterde yok', og: '/paylasim.png', sema: [],
  aciklama: 'Aradığın sayfa taşınmış ya da hiç yazılmamış olabilir. Hazır fizik, fen ve biyoloji notlarının hepsine ana sayfadan ulaşabilirsin.',
  html: `
${ust(site, C.ink, C.sari)}
<main><section class="b kareli" style="padding-block:clamp(56px,9vw,120px)"><h1>Bu sayfa defterde yok</h1><p style="font-size:20px;margin:20px 0 26px">Adres yanlış yazılmış ya da sayfa taşınmış olabilir. Hazır notların hepsi ana sayfada.</p><a class="dug" href="/#dersler">Notlara dön</a></section></main>${alt(site)}`,
});
