// Generates placeholder product images, hero poster and OG image. Run: node scripts/make-assets.mjs
// Replace the placeholder files with real photos (same names, or edit src/data/products.js).
import sharp from 'sharp'
import fs from 'node:fs'

const out = 'public/images/products'
fs.mkdirSync(out, { recursive: true })

const steel = `<linearGradient id="st" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#f4f6f9"/><stop offset=".45" stop-color="#b8bec7"/><stop offset="1" stop-color="#6d747e"/></linearGradient>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f5"/><stop offset="1" stop-color="#c9ced6"/></linearGradient>
  <radialGradient id="sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`

const glyphs = {
  'pipes-and-tubes': `<rect x="130" y="230" width="540" height="140" fill="url(#st)"/><ellipse cx="670" cy="300" rx="34" ry="70" fill="#8d949e"/><ellipse cx="670" cy="300" rx="22" ry="52" fill="#3c424b"/><ellipse cx="130" cy="300" rx="34" ry="70" fill="#d6dae0"/>`,
  'butt-weld-fittings': `<path d="M230 140 H330 V330 H560 V430 H230 Z" fill="url(#st)"/><ellipse cx="280" cy="140" rx="50" ry="14" fill="#3c424b"/><ellipse cx="560" cy="380" rx="14" ry="50" fill="#3c424b"/>`,
  'forged-fittings': `<rect x="180" y="240" width="440" height="120" fill="url(#st)"/><rect x="340" y="120" width="120" height="130" fill="url(#st)"/><ellipse cx="400" cy="120" rx="60" ry="16" fill="#3c424b"/>`,
  flanges: `<circle cx="400" cy="300" r="190" fill="url(#st)"/><circle cx="400" cy="300" r="85" fill="#3c424b"/><circle cx="400" cy="300" r="105" fill="none" stroke="#8d949e" stroke-width="8"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${400 + 145 * Math.cos((i * Math.PI) / 4)}" cy="${300 + 145 * Math.sin((i * Math.PI) / 4)}" r="16" fill="#3c424b"/>`).join('')}`,
  'olets-and-bends': `<rect x="150" y="300" width="500" height="110" fill="url(#st)"/><path d="M350 300 V190 H450 V300 Z" fill="url(#st)"/><ellipse cx="400" cy="190" rx="50" ry="14" fill="#3c424b"/>`,
  'fasteners-and-gaskets': `<polygon points="240,170 290,140 360,140 410,170 410,230 360,260 290,260 240,230" fill="url(#st)"/><rect x="400" y="180" width="270" height="60" fill="url(#st)"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="${430 + i * 34}" y1="180" x2="${450 + i * 34}" y2="240" stroke="#6d747e" stroke-width="5"/>`).join('')}<circle cx="520" cy="400" r="70" fill="none" stroke="#8d949e" stroke-width="22"/>`,
  'plates-sheets-bars': `<polygon points="180,360 560,360 640,300 260,300" fill="#d6dae0"/><polygon points="180,360 560,360 560,395 180,395" fill="url(#st)"/><polygon points="560,360 640,300 640,335 560,395" fill="#8d949e"/><polygon points="220,300 600,300 680,240 300,240" fill="#e4e8ed"/><polygon points="220,300 600,300 600,335 220,335" fill="url(#st)"/>`,
  forgings: `<ellipse cx="400" cy="320" rx="230" ry="95" fill="#8d949e"/><ellipse cx="400" cy="290" rx="230" ry="95" fill="url(#st)"/><ellipse cx="400" cy="290" rx="120" ry="45" fill="#3c424b"/>`,
}

for (const [slug, g] of Object.entries(glyphs)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><defs>${steel}</defs>
    <rect width="800" height="600" fill="url(#bg)"/>
    <ellipse cx="400" cy="470" rx="260" ry="34" fill="url(#sh)"/>${g}
    <text x="400" y="560" font-family="Arial" font-size="22" letter-spacing="4" text-anchor="middle" fill="#6d747e">PLACEHOLDER IMAGE</text></svg>`
  await sharp(Buffer.from(svg)).webp({ quality: 78 }).toFile(`${out}/placeholder-${slug}.webp`)
}

// Hero poster (navy blueprint with the mark)
const mark = fs.readFileSync('public/favicon.svg', 'utf8').replace(/<svg[^>]*>/, '<svg x="760" y="340" width="400" height="333" viewBox="0 0 120 100">')
const poster = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs>
  <linearGradient id="n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A2E73"/><stop offset="1" stop-color="#061A44"/></linearGradient>
  <pattern id="g" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="#B8BEC7" stroke-opacity=".08"/></pattern></defs>
  <rect width="1920" height="1080" fill="url(#n)"/><rect width="1920" height="1080" fill="url(#g)"/>${mark}</svg>`
await sharp(Buffer.from(poster)).jpeg({ quality: 70 }).toFile('public/videos/hero-poster.jpg')

// Open Graph image
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs>
  <linearGradient id="n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A2E73"/><stop offset="1" stop-color="#061A44"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#n)"/>${fs.readFileSync('public/images/logo/metrulon-mark-white.svg', 'utf8').replace(/<svg[^>]*>/, '<svg x="80" y="150" width="300" height="250" viewBox="0 0 120 100">')}
  <text x="420" y="260" font-family="Arial" font-weight="700" font-size="84" fill="#fff" letter-spacing="6">METRULON</text>
  <text x="420" y="320" font-family="Arial" font-size="32" fill="#B8BEC7" letter-spacing="8">STEEL AND ENGINEERING</text>
  <text x="420" y="420" font-family="Arial" font-size="34" fill="#fff">Pipes, fittings and flanges</text>
  <text x="420" y="470" font-family="Arial" font-size="28" fill="#F28C28">Manufacturer and exporter, Mumbai</text></svg>`
await sharp(Buffer.from(og)).png().toFile('public/og-image.png')

// Logo PNGs
for (const n of ['metrulon-mark', 'metrulon-mark-white']) {
  await sharp(fs.readFileSync(`public/images/logo/${n}.svg`), { density: 400 }).png().toFile(`public/images/logo/${n}.png`)
}
console.log('assets done')
