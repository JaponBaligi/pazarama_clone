import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
const htmlDir = join(process.env.TEMP || '/tmp', 'pz-stores')
const publicDir = 'c:/Users/panko/Desktop/web_programlama_odev_clone/210101069_pazarama_clone/public/images/stores'

function decode(value) {
  return String(value || '')
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
}

function parseCards(html, store, limit = 12) {
  const grid = html.split('data-testid="listing-product-card-grid"').slice(1)
  const row = html.split('data-testid="listing-product-card-row"').slice(1)
  const chunks = grid.length ? grid : row
  const items = []
  const seen = new Set()
  for (const chunk of chunks) {
    const magaza = chunk.match(/magaza=([a-z0-9-]+)/)?.[1]
    if (store && magaza && magaza !== store) continue
    const href = chunk.match(/href="(\/[^"]+-p-[^"?]+)/)?.[1]
    const name = decode(chunk.match(/displayName="([^"]+)"/)?.[1] || chunk.match(/title="([^"]+)"/)?.[1] || '')
    const img = chunk.match(/src="(https:\/\/img\.pzrmcdn\.com\/[^"]+)"/)?.[1]
      || chunk.match(/data-src="(https:\/\/img\.pzrmcdn\.com\/[^"]+)"/)?.[1]
    if (!href || !name || !img || seen.has(href)) continue
    seen.add(href)
    items.push({ href, img })
    if (items.length >= limit) break
  }
  return items
}

function isImage(buf) {
  const jpeg = buf[0] === 0xff && buf[1] === 0xd8
  const png = buf[0] === 0x89 && buf[1] === 0x50
  const avif = buf.toString('ascii', 4, 8) === 'ftyp'
  const webp = buf.toString('ascii', 0, 4) === 'RIFF'
  return (jpeg || png || avif || webp) && buf.length > 1000
}

function curl(url, outFile) {
  spawnSync('curl.exe', [
    '-sL',
    '-A', ua,
    '-H', 'Referer: https://www.pazarama.com/',
    '-H', 'Accept: image/jpeg,image/png,image/avif,image/webp,*/*;q=0.1',
    url,
    '-o', outFile,
  ])
}

const report = []
for (const file of readdirSync(htmlDir).filter((name) => name.endsWith('.html'))) {
  const store = file.replace(/\.html$/, '')
  if (store === 'report') continue
  const html = readFileSync(join(htmlDir, file), 'utf8')
  let cards = parseCards(html, store)
  if (cards.length < 8) {
    cards = parseCards(html, '', 12)
  }
  const dir = join(publicDir, store)
  mkdirSync(dir, { recursive: true })
  let ok = 0
  let fail = 0
  cards.forEach((card, index) => {
    const n = String(index + 1).padStart(2, '0')
    const out = join(dir, `${n}.jpg`)
    curl(card.img, out)
    const buf = existsSync(out) ? readFileSync(out) : Buffer.alloc(0)
    if (isImage(buf)) ok += 1
    else fail += 1
  })
  report.push({ store, cards: cards.length, ok, fail })
  console.log(`${store}: ok=${ok} fail=${fail}`)
}

writeFileSync(join(htmlDir, 'image-report.json'), `${JSON.stringify(report, null, 2)}\n`)
const failed = report.filter((item) => item.fail)
console.log(JSON.stringify({ stores: report.length, failed }, null, 2))
