import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')
mkdirSync(join(root, 'products'), { recursive: true })
mkdirSync(join(root, 'banners'), { recursive: true })

const categories = [
  ['elektronik', '#1d4ed8', 'Elektronik'],
  ['moda', '#be185d', 'Moda'],
  ['ev-yasam', '#0f766e', 'Ev Yaşam'],
  ['supermarket', '#b45309', 'Market'],
  ['kozmetik', '#7c3aed', 'Kozmetik'],
  ['spor', '#047857', 'Spor'],
  ['anne-bebek', '#db2777', 'Bebek'],
  ['kitap', '#4338ca', 'Kitap'],
  ['ayakkabi', '#9a3412', 'Ayakkabı'],
  ['petshop', '#ca8a04', 'Pet'],
  ['otomotiv', '#334155', 'Oto'],
  ['oyuncak', '#c026d3', 'Oyuncak'],
]

function svg(label, color, alt = false) {
  const bg = alt ? '#f8fafc' : '#eef2ff'
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="${bg}"/>
  <rect x="80" y="80" width="640" height="640" rx="36" fill="${color}"/>
  <text x="400" y="410" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" fill="#ffffff">${label}</text>
</svg>`
}

for (const [slug, color, label] of categories) {
  writeFileSync(join(root, 'products', `${slug}.svg`), svg(label, color, false))
  writeFileSync(join(root, 'products', `${slug}-alt.svg`), svg(`${label} 2`, color, true))
}

const banners = [
  ['hero-1.svg', '#1d4ed8'],
  ['hero-2.svg', '#be185d'],
  ['hero-3.svg', '#0f766e'],
]
for (const [file, color] of banners) {
  writeFileSync(
    join(root, 'banners', file),
    `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="640" viewBox="0 0 1600 640">
  <rect width="1600" height="640" fill="${color}"/>
</svg>`
  )
}
