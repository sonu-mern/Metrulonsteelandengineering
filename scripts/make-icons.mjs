import sharp from 'sharp'
import fs from 'node:fs'
const svg = fs.readFileSync('public/favicon.svg')
for (const [n, s] of [['favicon-16',16],['favicon-32',32],['apple-touch-icon',180],['icon-192',192],['icon-512',512]]) {
  await sharp(svg, { density: 600 }).resize(s, s, { fit: 'contain', background: '#ffffff00' }).png().toFile('public/' + n + '.png')
}
