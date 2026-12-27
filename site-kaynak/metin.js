// İçerik dosyalarını okur: üstte "anahtar: değer" satırları, altta bölümler. Söz dizimi AGENTS.md içinde.
const fs = require('fs');

// Fosforlu kalem renkleri (bölüm başlıkları)
const FOS = { sari: '#fbe08a', turuncu: '#fbcb9d', turkuaz: '#9ddfe3', yesil: '#c5e58a', kirmizi: '#f7b4b4', mavi: '#a8dcf7', pembe: '#f9bcd8', mor: '#cdbbe9', kahve: '#dcc3ae' };
const KUTU = { turuncu: '#f5862a', mor: '#7446b8', kirmizi: '#d42f2f', yesil: '#23803a', turkuaz: '#0b7d85' };
// Çizimdeki renkle eşleşen kelimeler: [turuncu:Gelen ışın]. Beyaz üstünde okunacak kadar koyu
const YAZI = { turuncu: '#b85607', kirmizi: '#d42f2f', gri: '#5b648f', turkuaz: '#0b7d85', mor: '#7446b8', mavi: '#1d74b8', yesil: '#23803a' };
// Bir büyüklük her yerde aynı renktedir
const BUYUKLUK = { P: '#7446b8', F: '#d42f2f', A: '#1d74b8', h: '#0b7d85', d: '#b85607', g: '#23803a', v: '#d42f2f', a: '#b85607', x: '#1d74b8', t: '#0b7d85', V: '#1d74b8', G: '#7446b8', Q: '#d42f2f', m: '#1d74b8', c: '#b85607', T: '#7446b8', L: '#23803a', C: '#0b7d85' };
const TUR = ['ornekler', 'karisan', 'sorular', 'kartlar', 'adimlar', 'konular', 'dagilim', 'tablo', 'tarihler'];

const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;

// Dosyayı ayırır. Aynı anahtar birden çok kez yazılırsa (sayfa:) liste olur.
function oku(dosya) {
  const hata = m => { throw new Error(`${dosya}: ${m}`); };
  const ham = fs.readFileSync(dosya, 'utf8').replace(/\r/g, ''), kes = ham.search(/^## /m);
  const bilgi = { sayfa: [] }, bolumler = [];
  for (const s of (kes < 0 ? ham : ham.slice(0, kes)).split('\n').filter(x => x.trim())) {
    const m = s.match(/^([\wçğıöşü-]+):\s*(.*)$/i) || hata(`anlaşılmayan satır: ${s}`);
    if (m[1] === 'sayfa') bilgi.sayfa.push(m[2]);
    else if (m[1] in bilgi) hata(`"${m[1]}" iki kez yazılmış`);
    else bilgi[m[1]] = m[2].trim();
  }
  if (kes >= 0) for (const b of ham.slice(kes).split(/^## /m).slice(1)) {
    const [ilk, ...kalan] = b.split('\n'), m = ilk.match(/^(.*?)\s*(?:\{([^}]*)\})?\s*$/);
    const bolum = { ad: m[1], tur: 'anlatim', parcalar: kalan.join('\n').split(/\n\s*\n/).map(x => x.trim()).filter(Boolean) };
    for (const e of (m[2] || '').split(/\s+/).filter(Boolean)) {
      if (e[0] === '#') bolum.id = e.slice(1);
      else if (TUR.includes(e)) bolum.tur = e;
      else if (FOS[e]) bolum.renk = FOS[e];
      else hata(`"${bolum.ad}" bölümünde bilinmeyen etiket: ${e}`);
    }
    bolumler.push(bolum);
  }
  return { dosya, bilgi, bolumler };
}

// Satır içi yazım: **kalın**, [P] renkli büyüklük, [F]_1 alt indis, {üst|alt} kesir, [yazı](not adresi)
// Sayı ile birimi ("20 N") ve sayının basamakları ("101 325") satır sonunda ayrılmaz
const BIRIM = /(\d) (?=(?:Pa|N|J|W|K|°C|atm|kg|g|mg|km|m|cm|mm|nm|µm|L|mL|s)(?![A-Za-zçğıöşüÇĞİÖŞÜ]))/g;
const satirIci = (s, adres) => s
  .replace(/ ([<>]) /g, (_, k) => k === '<' ? ' &lt; ' : ' &gt; ')
  .replace(BIRIM, '$1\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, y, a) => `<a href="${adres(a)}">${y}</a>`)
  .replace(/\[([a-z]+):([^\]]+)\]/g, (_, r, y) => { if (!YAZI[r]) throw new Error(`bilinmeyen yazı rengi: ${r}`); return `<span style="color:${YAZI[r]}">${y}</span>`; })
  .replace(/\[([A-Za-z])\]/g, (_, k) => { if (!BUYUKLUK[k]) throw new Error(`[${k}] büyüklüğünün rengi yok, metin.js içindeki BUYUKLUK listesine ekle`); return `<b style="color:${BUYUKLUK[k]}">${k}</b>`; })
  .replace(/<\/b>_([\wçğıöşü]+)/g, '</b><sub>$1</sub>')
  .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (_, a, b) => fr(a, b))
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

const gorselOku = s => { const m = s.match(/^!\[([^\]]+)\]\(([\w-]+)(?: (\d+))?\)\s*([\s\S]*)$/); return m && { alt: m[1], ad: m[2], en: m[3], metin: m[4] }; };

// Bir parçayı (boş satırlarla ayrılmış) HTML'e çevirir
function parca(s, adres, ps = '') {
  const satirlar = s.split('\n'), ic = x => satirIci(x, adres);
  if (s.startsWith('$ ')) return `<p class="el" style="font-size:36px;font-weight:760">${ic(s.slice(2))}</p>`;
  if (s[0] === '>') { const renk = s.match(/^>(\w*)/)[1] || 'turuncu'; if (!KUTU[renk]) throw new Error(`bilinmeyen kutu rengi: ${renk}`); return `<div style="border:3px solid ${KUTU[renk]};border-radius:22px 16px 24px 14px/16px 24px 14px 22px;background:#fff;padding:14px 18px">${satirlar.map(x => ic(x.replace(/^>\w* ?/, ''))).join('<br>')}</div>`; }
  if (/^\d+\. /.test(s)) return `<ol style="margin:0;padding-left:1.3em">${maddeler(s, adres)}</ol>`;
  if (s.startsWith('- ')) return `<ul style="margin:0;padding-left:1.2em">${satirlar.map(x => `<li>${ic(x.replace(/^- /, ''))}</li>`).join('')}</ul>`;
  if (/^(!\[|\? |= |#)/.test(s)) throw new Error(`burada kullanılamayan parça: ${s.slice(0, 60)}`);
  return `<p${ps}>${satirlar.map(ic).join('<br>')}</p>`;
}
const maddeler = (s, adres) => s.split('\n').map(x => `<li>${satirIci(x.replace(/^\d+\. /, ''), adres)}</li>`).join('');
// "### başlık" ile başlayan maddelere böler
const kartlar = parcalar => { const o = []; for (const p of parcalar) p.startsWith('### ') ? o.push({ ad: p.slice(4), ic: [] }) : o.at(-1).ic.push(p); return o; };
const sorular = b => b.parcalar.map(p => { const m = p.match(/^\? ([\s\S]+?)\n= ([\s\S]+)$/); if (!m) throw new Error(`soru "? soru" ve "= cevap" satırlarından oluşmalı: ${p.slice(0, 60)}`); return [m[1], m[2]]; });

module.exports = { oku, satirIci, parca, maddeler, kartlar, sorular, gorselOku, fr, FOS, KUTU, BUYUKLUK };
