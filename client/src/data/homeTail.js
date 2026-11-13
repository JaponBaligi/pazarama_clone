/** Live home tail (after Öne Çıkan Kategoriler) — CDP scrape 2026-11-13. */

import { homeSponsoredShelfProducts } from './homeSponsoredShelfProducts.js'

function cleanHref(href) {
  if (!href) return '/'
  let h = String(href)
  h = h.replace(/^https?:\/\/(www\.)?pazarama\.com/i, '')
  h = h.replace(/^\/pazarama\.com/, '')
  if (!h.startsWith('/')) h = `/${h}`
  return h || '/'
}

export const homePopularStores = [
  { name: "Bioxcin", href: "/magaza/bioxcin?siralama=cok-satanlar", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/34uvlr5oxde0x3nsor5xv.png" },
  { name: "Nutraxin", href: "/magaza/nutraxin?siralama=cok-satanlar", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/m0j_wqaszsnyu7p9boqc0.png" },
  { name: "Bioblas", href: "/magaza/bioblas?siralama=cok-satanlar", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/dapwsxyc1gnozelwnv9dr.png" },
  { name: "Evidea", href: "/magaza/evidea", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/6hgw2bhcvjrhlugskakxo.png" },
  { name: "Ayakkabı Dünyası", href: "/magaza/ayakkabi-dunyasi", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/ogwtncrdw_ojt8ne2vz0e.png" },
  { name: "Paşabahçe", href: "/magaza/pasabahce", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/cxmekvk5mi_kpax82j92z.png" },
  { name: "DeFacto", href: "/magaza/defacto", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/fmq7s_n_agz97rz8cn4xm.jpg" },
  { name: "İş Kültür", href: "/magaza/is-kultur", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/nb9nssmesibj_duowhip.png" },
  { name: "Adidas", href: "/firsat/adidas-pazaramada-lansmana-ozel-urunleri-kacirma", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/li7p290fx2zt4hi3gb8sg.png" },
  { name: "Hatemoğlu", href: "/magaza/hatemoglu", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/fimaLogo/hatemoglu%403x.png" },
  { name: "Mavi", href: "/magaza/mavi", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/xni7hx8kfimmjbju0qeyi.jpg" },
  { name: "SaatveSaat", href: "/magaza/saatvesaat", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/8sxl6ggbi0dbjovd9hjgh.jpg" },
  { name: "Gürgençler Apple", href: "/magaza/gurgencler-apple", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/u4tmou8rydyuen_bum8n.png" },
  { name: "ebebek", href: "/magaza/ebebek", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/tn3txzozmtu3aonc4j2vt.jpg" },
  { name: "Bella Maison", href: "/magaza/bella-maison", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/aeksams_gbuntrpfw28m.png" },
  { name: "Samsung Türkiye", href: "/magaza/samsung-turkiye", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/fimaLogo/samsung.png" },
  { name: "MediaMarkt", href: "/magaza/mediamarkt", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/oqy_fyoycdu0hjxuplql_.png" },
  { name: "Einhell", href: "/einhell?satici=pazarama&ft", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/piyxppmnqk9wbwd9j0ii.png" },
  { name: "Tchibo", href: "/magaza/tchibo", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/7ekwdplwbj0d8k6ll4kqm.jpg" },
  { name: "Teknosa", href: "/magaza/teknosa", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/zke6os3fy4mzpv4ramxeh.png" },
  { name: "Altınyıldız Classics", href: "/magaza/altinyildiz-classics", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/p9hdr5tnur_ajcgurjat.png" },
  { name: "Goodyear", href: "/magaza/goodyear-car-accessories", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/trzavdrpsltgvaqc1buwf.png" },
  { name: "Ahlatcı Kuyumculuk", href: "/magaza/ahlatci-kuyumculuk", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/fimaLogo/ahlatci%20kuyumculuk%403x.png" },
  { name: "CarrefourSA", href: "/magaza/carrefoursa", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/cewwiouwrynuxgx6zp09v.jpg" },
  { name: "Tefal", href: "/magaza/tefal", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/jlwacqxtb4qt37yp6uipy.png" },
  { name: "Boyner", href: "/magaza/boyner", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/wg9q4evo3_lheuvmaqa6o.jpg" },
  { name: "Duracell", href: "/magaza/duracell", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/aibepm5bz1wgawcz6uhro.png" },
  { name: "Desa", href: "/magaza/desa", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/ctxpjjjko0svt34hja0nf.jpg" },
  { name: "AgaDigital", href: "/magaza/agakulche", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/plzuippdx3wg4sjevmlve.png" },
  { name: "Karcher", href: "/karcher?satici=pazarama&ft", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/odvgif_jburjkylmoaah8.png" },
  { name: "Karaca Home", href: "/magaza/karaca-home", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/apmuyqd6ykienltpzyut.jpg" },
  { name: "Homend", href: "/magaza/homend", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/lj4uovqvcoomjwgfysclv.png" },
  { name: "Braun", href: "/magaza/braun-shop", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/koexxlsziyw_x1jkfhhxd.png" },
  { name: "D'S damat", href: "/magaza/ds-damat", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/9umefacl5yfpcppwzwcg.png" },
  { name: "Civil", href: "/magaza/civil", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/izq0_lqzas7ktowltobf5.jpg" },
  { name: "Karaca", href: "/magaza/karaca", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/yhoqrp9_14h3473d3b5dl.jpg" },
  { name: "Gekas Kuyumculuk", href: "/magaza/gekas-kuyumculuk", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/dfh2bedls6xojwcrfeu.jpg" },
  { name: "70mai", href: "/magaza/70mai-turkiye", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/6jf8zjpa4aigfys935j7b.png" },
  { name: "KOTON", href: "/magaza/koton", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/l04m8orhmo5bhzfcgwtrc.png" },
  { name: "Züber Market", href: "/magaza/zuber-market", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/joi7bgvqvfoysevjgrz_x.png" },
  { name: "Fly Teknoloji", href: "/magaza/fly-technology", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/kaqktqxoehvovuwf1ril.png" },
  { name: "Wee Baby", href: "/magaza/wee-baby", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/mvbh3llw79gdnau3npfeb.png" },
  { name: "Xiaomi Türkiye", href: "/magaza/xiaomi-turkiye", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/oxw2ai5a9tpfb8rhdao3o.jpg" },
  { name: "City Shop", href: "/magaza/cityshop", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/pnrmbbbtxgqtl5oej4trw.jpg" },
  { name: "bkmkitap", href: "/magaza/bkmkitap", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/wvd8vl3g6zcd4eqa1xnr.png" },
  { name: "Saga Müzik Çekmeköy", href: "/magaza/saga-muzik-cekmekoy", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/nqrmm20yrenpaxsqpbjt.png" },
  { name: "Haus", href: "/magaza/haus", img: "https://cdn.pazarama.com/mnresize/196/116/store/banners/gwjlapc40ahrvnzng25_a.png" },
  { name: "Shark", href: "/firsat/sharkninja", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/mbcroocyd0avlllofim_c.png" },
  { name: "Ninja", href: "/firsat/sharkninja", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/sr5_nmqrb9qiio5uhznpm.png" },
  { name: "RHM Dükkan", href: "/magaza/rhm-dukkan", img: "https://img.pzrmcdn.com/mnresize/196/116/store/banners/getwdpnbcfomvonv0qzdj.png" },
].map((s) => ({ ...s, href: cleanHref(s.href) }))

/** Dynamic shelves repeated after sponsored rail (live order). */
export const homeDynamicShelfRepeats = ['yudum', 'einhell']

export const homeSponsoredShelf = {
  key: 'sponsored-one-cikan-urunler',
  title: 'Öne Çıkan Ürünler',
  reklam: true,
  to: '/firsatlar',
  /** Live CDP scrape (Özkan / Home Plus / Bite Nose) — not deals API. */
  products: homeSponsoredShelfProducts || [],
}

export const homeOpportunitySections = [
  {
    key: 'alisveris',
    title: 'Alışveriş Fırsatları',
    banners: [
      { alt: "Çiftçi Kadın Ürünlerinde %15 İndirim", href: '/firsat/ciftci-kadin-urunlerinde-15-indirim', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/9l1prdpnxdcgyzmuyphk5.png' },
      { alt: 'Mesa Kozmetik Tüm ürünlerde %10 indirim', href: '/magaza/mesa-kozmetik', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/wjbitf2bzbrkwsndzoyh.jpg' },
      { alt: 'Doğuş Askı Mağazasında Avantajlı Fiyatlar', href: '/magaza/dogus-aski', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/k4vuevlgwpdqgahnk6qg.png' },
      { alt: "SUVAY Mağazasında Tüm ürünlerde %10 İndirim", href: '/magaza/suvay', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/pl7ohbxjekkigjrqemswm.jpg' },
      { alt: 'HOME PLUS %10 İndirim', href: '/magaza/home-plus', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/_jzgld6_aw1zjlyzrx9fe.jpg' },
    ],
  },
  {
    key: 'ev-yasam',
    title: 'Ev Yaşam Fırsatları',
    banners: [
      { alt: 'Brita-Art Global', href: '/magaza/brita-art-group-global', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/dvsl_slabszgppkuwwfpm.png' },
      { alt: "Soley %45 İndirime Ek Fırsatları", href: '/firsat/soleyde-indirim-firsati', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/x5uo1lsibugtutgd9dujt.png' },
      { alt: 'Madam Coco Sepette İndirim Fırsatları', href: '/firsat/madame-coco-ev-yasam-firsatlari', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/atlkrc0bn01ahy4ipmm.jpg' },
      { alt: "Sürahi Alımında Kireç Uzmanı 2'li Filtre Sepette %10 İndirimle", href: '/magaza/brita-art-group-global?kategori=surahi-karaf-k-k05502&ft', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/g8cp3hj8rf62ktk0zmnlv.jpg' },
      { alt: 'Bera Yatak Sepette %10 İndirim Fırsatı', href: '/magaza/bera-yatak', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/hko_xmzvto75gd5x7aid.png' },
      { alt: "Taç %50'ye Varan İndirim Fırsatı", href: '/firsat/tac-secili-urunlerde-indirim-firsati', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/4tcze7q1414ikqko6l5.png' },
    ],
  },
  {
    key: 'kozmetik',
    title: 'Kozmetik Fırsatları',
    banners: [
      { alt: "Kozmetikte Pazarama Plus'a Özel Fırsatlar", href: '/firsat/kozmetikte-pazarama-plusa-ozel-firsatlar?isplus=1&ft', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/lsgrdkc1k9wsjwoslhrvg.png' },
      { alt: 'Aradığın Dermokozmetik Ürünleri', href: '/firsat/aradigin-dermokozmetik-urunleri', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/82aunzbyoqarw1sp71sfj.png' },
      { alt: "MisshaTürkiye Seçili Ürünlerde 5 Al 4 Öde ve 2. ürüne %30'a varan İndirim!", href: '/magaza/misshaturkiye?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/qjirsno1s6axshqkv0uzp.png' },
    ],
  },
  {
    key: 'pet-shop',
    title: 'Pet Shop Fırsatları',
    banners: [
      { alt: 'Pati Kart', href: '/kampanya/pet-shop', img: 'https://cdn.pazarama.com/mnresize/790/418/store/banners/mnfabq7esbcrlp2fkvaqa.png' },
      { alt: 'Enjoy kedi ve köpek mamalarında kaçırılmayacak fırsatlar', href: '/enjoy?siralama=en-cok-degerlendirilenler', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/fgjbwqjttjifvn6dduh8.png' },
      { alt: 'Pro Plan kedi ve köpek mamalarında Fırsatlar', href: '/pro-plan', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/xcqcuphw9xw4hswkakjor.png' },
      { alt: 'Haustier markalı Otomatik Kedi Tuvaleti ve Sebillerinde Kaçırılmaz Fırsatlar!', href: '/magaza/bizbiz-e', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/wrzqk5wqzrrg95404i3f8.png' },
      { alt: 'Mutlu Patiler İçin Bimama Ürünlerinde Süper Fiyatlar!', href: '/magaza/bimama', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/rgz34savayw2phpsfrbo0.png' },
      { alt: "EVOFONE mağazasında Petkit ürünlerinde Kasım'a Özel Süper Fiyatlar ve Kuponlar", href: '/magaza/evofone', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/qcvvvvpfikbc_xpr1cnhs.png' },
    ],
  },
  {
    key: 'yapi-market',
    title: 'Yapı Market Fırsatları',
    banners: [
      { alt: 'Yapı Market Fırsatları', href: '/firsatlar/l-yapi-market-firsatlari', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/3sl21hgnkdhbbrr4kc6fg.png' },
      { alt: "Assur Ürünlerinde %10 İndirim", href: '/magaza/profesyonel-el-aletleri', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/4hl087oefwbcx90duum5q.png' },
      { alt: 'Günsan Elektrik Fırsatları', href: '/ev-yasam-yapi-market-k-K05?satici=gunsan-elektrik&ft', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/bwdscr2ht16xdpzlvwu_i.png' },
    ],
  },
  {
    key: 'moda',
    title: 'Moda Fırsatları',
    banners: [
      { alt: "Ramsey %70'e varan indirim", href: '/magaza/ramsey', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/vvf0xxiehi4v4hiup8xbf.png' },
      { alt: "Kip mağazasında %70'e varan indirim", href: '/magaza/kip', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/xywozj6hd9b3bxr2bpb.png' },
      { alt: "Boyner Olay Kasım %60'a varan indirimler", href: '/magaza/boyner', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/h8gwgj9z89sbrsqt7pggz.jpg' },
      { alt: "Bad Bear %50 indirime ek tüm ürünlerde 2 al 1 öde", href: '/magaza/bad-bear', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/zu68bswjrawmrsro5xtnb.jpg' },
      { alt: "Tudors'ta %70'e varan indirim", href: '/magaza/tudors', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/ook7itoesokebbhcgls7.png' },
    ],
  },
  {
    key: 'ayakkabi-canta',
    title: 'Ayakkabı & Çanta Fırsatları',
    banners: [
      { alt: 'Hotiç %40 İndirim', href: '/magaza/hotic', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/lrvvfo6imxe23abkhtzso.jpg' },
      { alt: "Pabucline Mağazasında %50'ye Varan İndirimler", href: '/magaza/pabucline', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/atxmxq0zmsdvitf1515z.jpg' },
      { alt: "Tamer Tanca Sepette %52'ye Varan İndirimler!", href: '/magaza/tamer-tanca', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/zenvfy_b3dxi8icgbdmn.jpg' },
      { alt: "Ayakkabı Fuarı Mağazasında Sepette %60'a Varan İndirimler!", href: '/magaza/ayakkabi-fuari', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/jdc0rsot1b_cor8ctb9t2.png' },
      { alt: "Valmenti Sepette %50'ye Varan İndirimler", href: '/magaza/valmenti', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/yzyvvs0s3axzztju8jfty.jpg' },
      { alt: "Lucky Bees Seçili Ürünlerde %45'e Varan İndirimler!", href: '/magaza/lucky-bees', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/nyz1f2zqwyx7uaqlkvtub.jpg' },
    ],
  },
  {
    key: 'aksesuar',
    title: 'Aksesuarlarda Fırsatlar',
    banners: [
      { alt: "bilezikci Sepette %35' Varan İndirimler!", href: '/magaza/bilezikci', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/ptyznj6numy95jpgjurju.jpg' },
      { alt: 'Kosovalı Saat Sepette %15 İndirim', href: '/magaza/kosovali-saat', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/3p9zc9qeyoqv4dlmbbpg.jpg' },
      { alt: 'Hilal Kuyumculuk&Saat Sepette %22 İndirim', href: '/magaza/hilal-kuyumculuk-saat', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/5atqntv7ncwugreajctax.jpg' },
      // untitled second row from live (saat banners under aksesuar block)
      { alt: 'Vanlılar Saat Sepette %15 İndirim!', href: '/magaza/vanlilar-saat', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/saqqjhvfwb6x5gc7i2cr.jpg' },
      { alt: 'Çankaya Saat Sepette %15 İndirim!', href: '/magaza/cankaya-saat', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/pttpuicyyyeffj1huz6cl.jpg' },
      { alt: 'SaatveSaat Sepette %10 İndirime Ek Kupon Fırsatları!', href: '/magaza/saatvesaat', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/p4k7tpq36uljcay_lkw7v.jpg' },
    ],
  },
  {
    key: 'beyaz-esya',
    title: 'Beyaz Eşya, Isıtma&Soğutma Fırsatları',
    banners: [
      { alt: 'Çamaşır Kurutma Makinelerinde Avantajlı Fiyatlar!', href: '/firsat/kurutma-makinesi-2026', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/nw0c7wdeutjxqtv7mmp47.png' },
      { alt: 'Bulaşık Makinelerinde Çok Satanlar!', href: '/firsat/bulasik-makinesi-2026', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/fnpqe7mqsfgsay_gmzwa.png' },
      { alt: 'Çamaşır Makinelerinde Avantajlı Fiyatlar!', href: '/firsat/camasir-makinesi-2026', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/w_zixfhoatt65dxljky5q.png' },
    ],
  },
  {
    key: 'cep-telefonu',
    title: 'Cep Telefonu Fırsatları',
    banners: [
      { alt: "Galaxy'nin En İyileri", href: '/samsung/cep-telefonu-k-K03043?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/pco3hm_6kbcmiismfpm6s.png' },
      { alt: 'Iphone Cep Telefonlarında Fırsatlar', href: '/apple/cep-telefonu-k-K03043?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/0trztblfpf98ouhxixht5.png' },
      { alt: 'Xiaomi Cep Telefonlarında En İyiler', href: '/xiaomi/cep-telefonu-k-K03043?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/my2c5bo1i053xklw61yue.png' },
    ],
  },
  {
    key: 'cep-telefonu-aksesuar',
    title: 'Cep Telefonu Aksesuar Fırsatları',
    banners: [
      { alt: 'Akıllı Saatlerde Süper Fırsatlar', href: '/akilli-saat-aksesuar-k-K03002?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/v9cwypsvpg6si_2mecfjm.png' },
      { alt: 'Bluetooth Kulaklıkları Keşfet', href: '/bluetooth-kulaklik-k-K03009?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/ff7oszsqvgl2uvrymn0ho.jpg' },
      { alt: 'Powerbanklerde Süper Fırsatlar', href: '/powerbank-tasinabilir-sarj-cihazi-k-K03030?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/ootldco3weiwzhxz_8o_.png' },
    ],
  },
  {
    key: 'anne-bebek',
    title: 'Anne&Bebek Fırsatları',
    banners: [
      { alt: 'Ohlalakoala %50 İndirim', href: '/magaza/ohlalakoala', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/baybczpuqbuaklc4axd.png' },
      { alt: 'Miniğimin Cicileri %35 İndirim', href: '/anne-bebek-k-K01?satici=minigimin-cicileri&ft', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/94tlif2pmutyt_vac6ejs.png' },
      { alt: "Hero Baby %40'a varan İndirim", href: '/hero-baby/anne-bebek-k-K01?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/tc0epcbfwalzlbk5urhun.png' },
    ],
  },
  {
    key: 'kucuk-ev-aletleri',
    title: 'Küçük Ev Aletleri Fırsatları',
    banners: [
      { alt: 'Dreame Ürünlerinde Süper Fiyatlar', href: '/dreame', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/krfqyvua_wwd1q0bfe7wg.png' },
      { alt: "oraimo markası artık Pazarama'da!", href: '/oraimo?satici=pazarama&ft', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/lrn6fj4bpvhya9kxha8s8.png' },
    ],
  },
  {
    key: 'tv-ses-oyun',
    title: 'Televizyon, Ses Sistemi ve Oyun Fırsatları',
    banners: [
      { alt: 'ROG Xbox Ally X  Deneyimini Keşfet!', href: '/asus/oyun-konsol-ve-dijital-servisler-k-K09?satici=cityshop,fly-technology-ankara&ft', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/n_fjhv0sl8jydefq2ijg.png' },
      { alt: 'Simülasyon Deneyimini Yaşa!', href: '/arama?q=Logitech%20G29', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/b1wuuy5svcdcmivy2hojh.png' },
      { alt: 'En Yeni Oyun Fırsatları Sepette Avantajlı Fiyatlar!', href: '/nintendo?siralama=cok-satanlar', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/pcr44tri3_2ms1mfykpyw.png' },
    ],
  },
  {
    key: 'otomotiv',
    title: 'Otomotiv ve Motosiklet Fırsatları',
    banners: [
      { alt: "Oto Paspas Pazarama'ya Özel Fiyatlar!", href: '/paspaslar-k-K12227', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/1vd51f5syup0zli3i8m05.png' },
      { alt: 'Araç İçi Kameralarda Pazarama Fırsatları!', href: '/arac-ici-kameralar-k-K12325', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/dvjhecxhnku2hjbi21zk1.png' },
      { alt: 'MOMO 2026 Kış Lastikleri', href: '/magaza/kormetal?marka=momo&mevsim=kis,dort-mevsim&ft', img: 'https://img.pzrmcdn.com/mnresize/790/418/store/banners/o3wiamio7pg3k8dyvh_u.png' },
    ],
  },
].map((sec) => ({
  ...sec,
  banners: sec.banners.map((b) => ({ ...b, href: cleanHref(b.href) })),
}))
