import fs from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const stores = [
  { name: 'Bioxcin', href: '/magaza/bioxcin?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/34uvlr5oxde0x3nsor5xv.png' },
  { name: 'Nutraxin', href: '/magaza/nutraxin?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/m0j_wqaszsnyu7p9boqc0.png' },
  { name: 'Bioblas', href: '/magaza/bioblas?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/dapwsxyc1gnozelwnv9dr.png' },
  { name: 'Evidea', href: '/magaza/evidea', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/6hgw2bhcvjrhlugskakxo.png' },
  { name: 'Ayakkabı Dünyası', href: '/magaza/ayakkabi-dunyasi', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/ogwtncrdw_ojt8ne2vz0e.png' },
  { name: 'Paşabahçe', href: '/magaza/pasabahce', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/cxmekvk5mi_kpax82j92z.png' },
  { name: 'DeFacto', href: '/magaza/defacto', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/fmq7s_n_agz97rz8cn4xm.jpg' },
  { name: 'İş Kültür', href: '/magaza/is-kultur', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/nb9nssmesibj_duowhip.png' },
  { name: 'Adidas', href: '/firsat/adidas-pazaramada-lansmana-ozel-urunleri-kacirma', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/li7p290fx2zt4hi3gb8sg.png' },
  { name: 'Hatemoğlu', href: '/magaza/hatemoglu', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/fimaLogo/hatemoglu%403x.png' },
  { name: 'Mavi', href: '/magaza/mavi', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/xni7hx8kfimmjbju0qeyi.jpg' },
  { name: 'SaatveSaat', href: '/magaza/saatvesaat', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/8sxl6ggbi0dbjovd9hjgh.jpg' },
  { name: 'Gürgençler Apple', href: '/magaza/gurgencler-apple', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/u4tmou8rydyuen_bum8n.png' },
  { name: 'ebebek', href: '/magaza/ebebek', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/tn3txzozmtu3aonc4j2vt.jpg' },
  { name: 'Bella Maison', href: '/magaza/bella-maison', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/aeksams_gbuntrpfw28m.png' },
  { name: 'Samsung Türkiye', href: '/magaza/samsung-turkiye', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/fimaLogo/samsung.png' },
  { name: 'MediaMarkt', href: '/magaza/mediamarkt', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/oqy_fyoycdu0hjxuplql_.png' },
  { name: 'Einhell', href: '/einhell?satici=pazarama&ft', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/piyxppmnqk9wbwd9j0ii.png' },
  { name: 'Tchibo', href: '/magaza/tchibo', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/7ekwdplwbj0d8k6ll4kqm.jpg' },
  { name: 'Teknosa', href: '/magaza/teknosa', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/zke6os3fy4mzpv4ramxeh.png' },
  { name: 'Altınyıldız Classics', href: '/magaza/altinyildiz-classics', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/p9hdr5tnur_ajcgurjat.png' },
  { name: 'Goodyear', href: '/magaza/goodyear-car-accessories', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/trzavdrpsltgvaqc1buwf.png' },
  { name: 'Ahlatcı Kuyumculuk', href: '/magaza/ahlatci-kuyumculuk', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/fimaLogo/ahlatci%20kuyumculuk%403x.png' },
  { name: 'CarrefourSA', href: '/magaza/carrefoursa', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/cewwiouwrynuxgx6zp09v.jpg' },
  { name: 'Tefal', href: '/magaza/tefal', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/jlwacqxtb4qt37yp6uipy.png' },
  { name: 'Boyner', href: '/magaza/boyner', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/wg9q4evo3_lheuvmaqa6o.jpg' },
  { name: 'Duracell', href: '/magaza/duracell', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/aibepm5bz1wgawcz6uhro.png' },
  { name: 'Desa', href: '/magaza/desa', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/ctxpjjjko0svt34hja0nf.jpg' },
  { name: 'AgaDigital', href: '/magaza/agakulche', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/plzuippdx3wg4sjevmlve.png' },
  { name: 'Karcher', href: '/karcher?satici=pazarama&ft', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/odvgif_jburjkylmoaah8.png' },
  { name: 'Karaca Home', href: '/magaza/karaca-home', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/apmuyqd6ykienltpzyut.jpg' },
  { name: 'Homend', href: '/magaza/homend', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/lj4uovqvcoomjwgfysclv.png' },
  { name: 'Braun', href: '/magaza/braun-shop', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/koexxlsziyw_x1jkfhhxd.png' },
  { name: "D'S damat", href: '/magaza/ds-damat', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/9umefacl5yfpcppwzwcg.png' },
  { name: 'Civil', href: '/magaza/civil', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/izq0_lqzas7ktowltobf5.jpg' },
  { name: 'Karaca', href: '/magaza/karaca', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/yhoqrp9_14h3473d3b5dl.jpg' },
  { name: 'Gekas Kuyumculuk', href: '/magaza/gekas-kuyumculuk', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/dfh2bedls6xojwcrfeu.jpg' },
  { name: '70mai', href: '/magaza/70mai-turkiye', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/6jf8zjpa4aigfys935j7b.png' },
  { name: 'KOTON', href: '/magaza/koton', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/l04m8orhmo5bhzfcgwtrc.png' },
  { name: 'Züber Market', href: '/magaza/zuber-market', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/joi7bgvqvfoysevjgrz_x.png' },
  { name: 'Fly Teknoloji', href: '/magaza/fly-technology', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/kaqktqxoehvovuwf1ril.png' },
  { name: 'Wee Baby', href: '/magaza/wee-baby', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/mvbh3llw79gdnau3npfeb.png' },
  { name: 'Xiaomi Türkiye', href: '/magaza/xiaomi-turkiye', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/oxw2ai5a9tpfb8rhdao3o.jpg' },
  { name: 'City Shop', href: '/magaza/cityshop', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/pnrmbbbtxgqtl5oej4trw.jpg' },
  { name: 'bkmkitap', href: '/magaza/bkmkitap', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/wvd8vl3g6zcd4eqa1xnr.png' },
  { name: 'Saga Müzik Çekmeköy', href: '/magaza/saga-muzik-cekmekoy', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/nqrmm20yrenpaxsqpbjt.png' },
  { name: 'Haus', href: '/magaza/haus', img: 'https://cdn.pazarama.com/mnresize/196/116/store/banners/gwjlapc40ahrvnzng25_a.png' },
  { name: 'Shark', href: '/firsat/sharkninja', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/mbcroocyd0avlllofim_c.png' },
  { name: 'Ninja', href: '/firsat/sharkninja', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/sr5_nmqrb9qiio5uhznpm.png' },
  { name: 'RHM Dükkan', href: '/magaza/rhm-dukkan', img: 'https://img.pzrmcdn.com/mnresize/196/116/store/banners/getwdpnbcfomvonv0qzdj.png' },
]

fs.writeFileSync(
  join(root, 'client/src/data/homePopularStores.live.json'),
  JSON.stringify({ scrapedAt: '2026-11-13', count: stores.length, stores }, null, 2)
)

const lines = stores
  .map(
    (s) =>
      `  { name: ${JSON.stringify(s.name)}, href: ${JSON.stringify(s.href)}, img: ${JSON.stringify(s.img)} },`
  )
  .join('\n')

const homeTailPath = join(root, 'client/src/data/homeTail.js')
let src = fs.readFileSync(homeTailPath, 'utf8')
const next = src.replace(
  /export const homePopularStores = \[[\s\S]*?\]\.map\(\(s\) => \(\{ \.\.\.s, href: cleanHref\(s\.href\) \}\)\)/,
  `export const homePopularStores = [\n${lines}\n].map((s) => ({ ...s, href: cleanHref(s.href) }))`
)

if (next === src) {
  console.error('Failed to patch homePopularStores in homeTail.js')
  process.exit(1)
}

fs.writeFileSync(homeTailPath, next)
console.log('Wrote', stores.length, 'stores')
