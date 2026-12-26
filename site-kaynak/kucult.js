// Büyük görsellerin telefon için 320 ve 720 piksellik kopyalarını üretir (gorsel.js sonunda kendisi çağırır)
const fs = require('fs'), path = require('path'), sharp = require('sharp'), A = path.join(__dirname, 'a/');
const { kucukler } = require('./sablon/ortak');
module.exports = async () => {
  const boyut = JSON.parse(fs.readFileSync(path.join(__dirname, 'boyut.json')));
  await Promise.all(Object.keys(boyut).flatMap(n => kucukler(boyut[n]).map(w => sharp(A + n + '.webp').resize({ width: w }).webp({ quality: 84 }).toFile(`${A}${n}-${w}.webp`))));
};
if (require.main === module) module.exports();
