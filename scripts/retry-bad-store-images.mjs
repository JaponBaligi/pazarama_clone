import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
const htmlDir = join(process.env.TEMP, 'pz-stores')
const publicDir = 'c:/Users/panko/Desktop/web_programlama_odev_clone/210101069_pazarama_clone/public/images/stores'

function isImage(buf) {
  const jpeg = buf[0] === 0xff && buf[1] === 0xd8
  const png = buf[0] === 0x89 && buf[1] === 0x50
  const avif = buf.toString('ascii', 4, 8) === 'ftyp'
  const webp = buf.toString('ascii', 0, 4) === 'RIFF'
  return (jpeg || png || avif || webp) && buf.length > 1000
}

function decode(value) {
  return String(value || '').replaceAll('&amp;', '&')
}

function parseCards(html, store) {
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
    items.push(img)
    if (items.length >= 12) break
  }
  return items
}

function curl(url, outFile) {
  spawnSync('curl.exe', [
    '-sL', '-A', ua,
    '-H', 'Referer: https://www.pazarama.com/',
    '-H', 'Accept: image/jpeg,image/png,image/webp,*/*;q=0.1',
    url, '-o', outFile,
  ])
}

let remaining = 0
for (const store of readdirSync(publicDir)) {
  const htmlFile = join(htmlDir, `${store}.html`)
  if (!existsSync(htmlFile)) continue
  const cards = parseCards(readFileSync(htmlFile, 'utf8'), store)
  const fallback = cards.length ? cards : parseCards(readFileSync(htmlFile, 'utf8'), '')
  fallback.forEach((img, index) => {
    const out = join(publicDir, store, `${String(index + 1).padStart(2, '0')}.jpg`)
    const buf = existsSync(out) ? readFileSync(out) : Buffer.alloc(0)
    if (isImage(buf)) return
    for (let attempt = 0; attempt < 3; attempt += 1) {
      curl(img, out)
      const next = existsSync(out) ? readFileSync(out) : Buffer.alloc(0)
      if (isImage(next)) return
    }
    remaining += 1
    console.log('still-bad', store, index + 1)
  })
}
console.log('remaining', remaining)
