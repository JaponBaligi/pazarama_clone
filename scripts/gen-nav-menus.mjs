import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, '../client/src/data')
const live = JSON.parse(fs.readFileSync(path.join(dataDir, 'megaMenu.live.json'), 'utf8'))
const existing = fs.readFileSync(path.join(dataDir, 'navMenus.js'), 'utf8')
const utilMatch = existing.match(/export const utilityLinks = \[[\s\S]*?\]\n/)

const codeMap = {
  elektronik: 'K04',
  'ev-yasam-yapi-market': 'K05',
  'anne-bebek': 'K01',
  'cep-telefonu-ve-aksesuar': 'K03',
  'ayakkabi-canta-ve-aksesuar': 'K02',
  'kitap-kirtasiye-hobi-oyuncak': 'K06',
  'kisisel-bakim-ve-kozmetik': 'K07',
  moda: 'K08',
  'otomobil-motosiklet-ve-aksesuarlari': 'K12',
  'oyun-konsol-ve-dijital-servisler': 'K09',
  'spor-ve-outdoor': 'K10',
  supermarket: 'K11',
  'pet-shop': 'K11228',
}

const top = live.leftCats.map((c) => ({
  name: c.name,
  slug: c.slug,
  liveCode: codeMap[c.slug] || '',
  to: c.to,
  icon: c.icon,
}))

const megaPopularBrands = [
  {
    name: 'Gürgençler Apple',
    to: '/magaza/gurgencler-apple',
    img: 'https://cdn.pazarama.com/mnresize/166/100/store/banners/u4tmou8rydyuen_bum8n.png',
  },
  {
    name: 'karaca',
    to: '/magaza/karaca',
    img: 'https://img.pzrmcdn.com/mnresize/166/100/store/banners/yhoqrp9_14h3473d3b5dl.jpg',
  },
  {
    name: 'Faber Castell',
    to: '/magaza/faber-castell',
    img: 'https://img.pzrmcdn.com/mnresize/166/100/store/banners/u3tsudyzh2ud8hvgncpan.png',
  },
]

const megaPromoBanner = {
  name: 'Vakıfbank 500 TL Ekstre İndirimi!',
  to: '/kampanya/vakifbank-worldcard-ekstre-indirimi',
  img: 'https://img.pzrmcdn.com/mnresize/540/60/store/banners/fx4xpkgxmmethoh6o7qol.png',
}

const out = `/** Top category chrome — live pazarama.com mega nav (scraped 2026-11-12) */
export const topCategories = ${JSON.stringify(top, null, 2)}

/** Mega menu: slug -> 4 visual columns, each an array of {title,to,links[]} groups */
export const megaMenu = ${JSON.stringify(live.tree, null, 2)}

/** Right rail inside mega panel */
export const megaPopularBrands = ${JSON.stringify(megaPopularBrands, null, 2)}
export const megaPromoBanner = ${JSON.stringify(megaPromoBanner, null, 2)}

${utilMatch ? utilMatch[0] : ''}
`

fs.writeFileSync(path.join(dataDir, 'navMenus.js'), out)
console.log('wrote navMenus.js', out.length, 'bytes')
