// Converts the chosen Pixabay photos (downloaded to %TEMP%/ind) to WebP for the industry cards.
import sharp from 'sharp'
import fs from 'node:fs'
const dir = process.env.TEMP + '/ind'
const map = {
  'oil-and-gas': 'pipeline-8838495',
  petrochemical: 'refinery-3613526',
  power: 'power-plant-4349830',
  'boilers-ibr': 'pipes-5146458',
  construction: 'cranes-3703469',
  water: 'water-treatment-plant-7382931',
  chemical: 'factory-644982',
  shipbuilding: 'ship-9319987',
  fertilizer: 'netherlands-93274',
  'food-and-pharma': 'wine-5049581',
}
fs.mkdirSync('public/images/industries', { recursive: true })
for (const [slug, src] of Object.entries(map)) {
  await sharp(`${dir}/${src}.jpg`).rotate().resize({ width: 900, height: 700, fit: 'cover' }).webp({ quality: 74 }).toFile(`public/images/industries/${slug}.webp`)
}
console.log('done')
