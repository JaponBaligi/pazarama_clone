import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')
mkdirSync(root, { recursive: true })

const categories = [
  { id: 'elektronik', slug: 'elektronik', name: 'Elektronik', parentId: null },
  { id: 'ev-yasam', slug: 'ev-yasam', name: 'Ev, Yaşam, Yapı Market', parentId: null },
  { id: 'anne-bebek', slug: 'anne-bebek', name: 'Anne Bebek', parentId: null },
  { id: 'cep-telefonu', slug: 'cep-telefonu', name: 'Cep Telefonu ve Aksesuar', parentId: null },
  { id: 'ayakkabi', slug: 'ayakkabi', name: 'Ayakkabı, Çanta', parentId: null },
  { id: 'kitap', slug: 'kitap', name: 'Kitap, Kırtasiye, Hobi, Oyuncak', parentId: null },
  { id: 'kozmetik', slug: 'kozmetik', name: 'Kişisel Bakım ve Kozmetik', parentId: null },
  { id: 'moda', slug: 'moda', name: 'Moda', parentId: null },
  { id: 'otomotiv', slug: 'otomotiv', name: 'Otomobil, Motosiklet', parentId: null },
  { id: 'oyun-konsol', slug: 'oyun-konsol', name: 'Oyun, Konsol ve Dijital Servisler', parentId: null },
  { id: 'spor', slug: 'spor', name: 'Spor ve Outdoor', parentId: null },
  { id: 'supermarket', slug: 'supermarket', name: 'Süpermarket', parentId: null },
  { id: 'petshop', slug: 'petshop', name: 'Pet Shop', parentId: null },
]

const brands = [
  { id: 'nova', slug: 'nova', name: 'NovaTech' },
  { id: 'lina', slug: 'lina', name: 'LinaModa' },
  { id: 'evora', slug: 'evora', name: 'Evora' },
  { id: 'marketia', slug: 'marketia', name: 'Marketia' },
  { id: 'purelia', slug: 'purelia', name: 'Purelia' },
  { id: 'aktive', slug: 'aktive', name: 'Aktive' },
  { id: 'minisoft', slug: 'minisoft', name: 'MiniSoft' },
  { id: 'folio', slug: 'folio', name: 'Folio' },
  { id: 'adim', slug: 'adim', name: 'Adım' },
  { id: 'pati', slug: 'pati', name: 'Pati' },
  { id: 'rota', slug: 'rota', name: 'Rota' },
  { id: 'oyunla', slug: 'oyunla', name: 'Oyunla' },
]

const sellers = [
  { id: 'clone-market', slug: 'clone-market', name: 'Clone Market' },
  { id: 'anadolu-depo', slug: 'anadolu-depo', name: 'Anadolu Depo' },
  { id: 'ege-magaza', slug: 'ege-magaza', name: 'Ege Mağaza' },
  { id: 'marmara-outlet', slug: 'marmara-outlet', name: 'Marmara Outlet' },
]

const catalogSeed = {
  elektronik: ['Kablosuz Kulaklık', 'Akıllı Saat', 'Bluetooth Hoparlör', 'Tablet 10 inç', 'Şarj Adaptörü', 'Powerbank 20.000 mAh', 'Mekanik Klavye', 'Oyuncu Mouse', 'Webcam Full HD', 'USB-C Hub'],
  'ev-yasam': ['Nevresim Takımı', 'Tava 28 cm', 'Saklama Kabı Seti', 'Masa Lambası', 'Havlu Seti', 'Elektrikli Süpürge', 'Ütü', 'Kahve Makinesi', 'Çaydanlık', 'Yastık'],
  'anne-bebek': ['Bebek Body', 'Islak Mendil', 'Biberon Seti', 'Bebek Bezi', 'Mama Önlüğü', 'Uyku Tulumu', 'Emzik Seti', 'Bebek Şampuanı', 'Puset Örtüsü', 'Diş Kaşıyıcı'],
  'cep-telefonu': ['Şarj Adaptörü', 'Powerbank 20.000 mAh', 'USB-C Hub', 'Telefon Kılıfı', 'Ekran Koruyucu', 'Kablosuz Şarj', 'Kulaklık Dönüştürücü', 'Araç Tutucu', 'Selfie Çubuğu', 'Sim İğnesi'],
  ayakkabi: ['Günlük Sneaker', 'Klasik Loafer', 'Bot', 'Sandalet', 'Omuz Çantası', 'Sırt Çantası Deri', 'Cüzdan', 'Kemer', 'Topuklu Ayakkabı', 'Ev Terliği'],
  kitap: ['Çizgili Defter', 'Roman Seti', 'Boya Kalemi 24’lü', 'Ajanda 2026', 'Sırt Çantası', 'Yapı Blokları', 'Puzzle 500 Parça', 'Peluş Ayı', 'Masa Oyunu', 'Boyama Seti'],
  kozmetik: ['Nemlendirici Krem', 'Güneş Kremi SPF50', 'Şampuan 400 ml', 'Dudak Balmı', 'Yüz Temizleme Jeli', 'El Kremi', 'Deodorant', 'Saç Kremi', 'Parfüm 50 ml', 'Maskara'],
  moda: ['Basic Tişört', 'Oversize Sweatshirt', 'Slim Jean', 'Keten Gömlek', 'Trençkot', 'Eşofman Takımı', 'Triko Kazak', 'Kargo Pantolon', 'Polo Yaka Tişört', 'Şişme Yelek'],
  otomotiv: ['Telefon Tutucu', 'Araç Şarjı', 'Cam Suyu', 'Oto Kokusu', 'Bagaj Organizer', 'Güneşlik', 'Lastik Parlatıcı', 'Acil Set', 'Koltuk Kılıfı', 'Paspas Takımı'],
  'oyun-konsol': ['Mekanik Klavye', 'Oyuncu Mouse', 'Webcam Full HD', 'Oyun Kolu', 'Kulaklık Standı', 'Konsol Çantası', 'HDMI Kablo', 'Oyun Kumandası', 'Şarj İstasyonu', 'Mouse Pad'],
  spor: ['Koşu Ayakkabısı', 'Yoga Matı', 'Dambıl Seti', 'Spor Çantası', 'Atlama İpi', 'Fitness Eldiveni', 'Termos 750 ml', 'Antrenman Tişörtü', 'Direnç Bandı', 'Bisiklet Kaskı'],
  supermarket: ['Filtre Kahve 1 kg', 'Zeytinyağı 1 L', 'Makarna 500 g', 'Süt 1 L', 'Yulaf Ezmesi', 'Bulaşık Deterjanı', 'Kağıt Havlu', 'Siyah Çay 1 kg', 'Bal 850 g', 'Pirinç 2 kg'],
  petshop: ['Kedi Maması 2 kg', 'Köpek Maması 3 kg', 'Kedi Kumu', 'Tasma', 'Oyuncak Top', 'Mama Kabı', 'Tırmalama Tahtası', 'Şampuan Pet', 'Ödül Maması', 'Taşıma Çantası'],
}

const brandByCategory = {
  elektronik: 'nova',
  'ev-yasam': 'evora',
  'anne-bebek': 'minisoft',
  'cep-telefonu': 'nova',
  ayakkabi: 'adim',
  kitap: 'folio',
  kozmetik: 'purelia',
  moda: 'lina',
  otomotiv: 'rota',
  'oyun-konsol': 'oyunla',
  spor: 'aktive',
  supermarket: 'marketia',
  petshop: 'pati',
}

const colors = ['Siyah', 'Beyaz', 'Mavi', 'Gri']
const sizesByCategory = {
  moda: ['S', 'M', 'L'],
  ayakkabi: ['38', '40', '42'],
  spor: ['S', 'M', 'L'],
}

function slugify(value) {
  return value
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const products = []
let index = 1
for (const category of categories) {
  const names = catalogSeed[category.slug]
  names.forEach((name, i) => {
    const brandId = brandByCategory[category.slug]
    const seller = sellers[i % sellers.length]
    const price = 4990 + ((index * 173) % 180000)
    const compareAt = i % 3 === 0 ? price + 2500 + (i * 400) : null
    const id = `p${String(index).padStart(3, '0')}`
    const sizes = sizesByCategory[category.slug] || ['Standart']
    const variants = []
    for (const color of colors.slice(0, 2)) {
      for (const size of sizes) {
        variants.push({
          id: `${id}-${slugify(color)}-${slugify(size)}`,
          color,
          size,
          stock: 4 + ((index + size.length) % 18),
        })
      }
    }
    products.push({
      id,
      sku: `SKU-${id.toUpperCase()}`,
      slug: `${slugify(name)}-${id}`,
      name: `${brands.find((b) => b.id === brandId).name} ${name}`,
      description: `${name}, eğitim amaçlı örnek katalog kaydıdır. Günlük kullanım için üretilmiş örnek üründür.`,
      brandId,
      categoryId: category.id,
      sellerId: seller.id,
      priceKurus: price,
      compareAtKurus: compareAt,
      rating: Number((3.6 + ((index % 14) / 10)).toFixed(1)),
      reviewCount: 8 + (index * 3) % 240,
      isDeal: i % 4 === 0,
      isNew: i % 5 === 0,
      imageUrl: `/images/products/${category.slug}.svg`,
      images: [
        `/images/products/${category.slug}.svg`,
        `/images/products/${category.slug}-alt.svg`,
      ],
      variants,
    })
    index += 1
  })
}

const campaigns = [
  { id: 'c1', slug: 'hafta-sonu', title: 'Hafta Sonu Fırsatları', description: 'Seçili ürünlerde örnek indirim.', productIds: products.filter((p) => p.isDeal).slice(0, 16).map((p) => p.id) },
  { id: 'c2', slug: 'yeni-sezon', title: 'Yeni Sezon', description: 'Yeni eklenen örnek ürünler.', productIds: products.filter((p) => p.isNew).slice(0, 16).map((p) => p.id) },
  { id: 'c3', slug: 'ev-yenileme', title: 'Ev Yenileme', description: 'Ev ve yaşam kategorisinden seçkiler.', productIds: products.filter((p) => p.categoryId === 'ev-yasam').map((p) => p.id) },
]

const bannersPath = join(root, 'banners.json')
const existingBanners = existsSync(bannersPath) ? JSON.parse(readFileSync(bannersPath, 'utf8')) : []
const existingHeroes = existingBanners.filter((item) => item.placement === 'hero')
const existingSide = existingBanners.filter((item) => item.placement === 'side' || item.placement === 'side-promo')
const existingPopularStores = existingBanners.filter((item) => item.placement === 'popular-store')
const sellersPath = join(root, 'sellers.json')
const existingSellers = existsSync(sellersPath) ? JSON.parse(readFileSync(sellersPath, 'utf8')) : []
const extraSellers = existingSellers.filter((item) => !sellers.some((seller) => seller.id === item.id))
const brandsPath = join(root, 'brands.json')
const existingBrands = existsSync(brandsPath) ? JSON.parse(readFileSync(brandsPath, 'utf8')) : []
const extraBrands = existingBrands.filter((item) => !brands.some((brand) => brand.id === item.id))
const productsPath = join(root, 'products.json')
const existingProducts = existsSync(productsPath) ? JSON.parse(readFileSync(productsPath, 'utf8')) : []
const extraProducts = existingProducts.filter((item) => !/^p\d{3}$/.test(item.id))
const existingSponsored = existingBanners.filter((item) => item.placement === 'sponsored' || item.placement === 'sponsored-brand')
const campaignsPath = join(root, 'campaigns.json')
const existingCampaigns = existsSync(campaignsPath) ? JSON.parse(readFileSync(campaignsPath, 'utf8')) : []
const extraCampaigns = existingCampaigns.filter((item) => !campaigns.some((campaign) => campaign.id === item.id || campaign.slug === item.slug))
const banners = [
  ...(existingHeroes.length
    ? existingHeroes
    : [
        { id: 'b1', title: 'Elektronikte örnek fırsat', subtitle: 'Kulaklık ve saatlerde vitrin', href: '/kategori/elektronik', imageUrl: '/images/banners/hero-1.svg', placement: 'hero' },
        { id: 'b2', title: 'Moda seçkisi', subtitle: 'Yeni sezon örnek parçalar', href: '/kategori/moda', imageUrl: '/images/banners/hero-2.svg', placement: 'hero' },
        { id: 'b3', title: 'Ev yenileme', subtitle: 'Mutfak ve yaşam ürünleri', href: '/kampanya/ev-yenileme', imageUrl: '/images/banners/hero-3.svg', placement: 'hero' },
      ]),
  ...existingSide,
  ...existingPopularStores,
  ...existingSponsored,
  { id: 's1', title: 'Alışveriş Özetin', subtitle: '', href: '/kampanyalar', imageUrl: '/images/shortcuts/alisveris-ozeti.png', placement: 'shortcut' },
  { id: 's2', title: 'Baby Turco', subtitle: '', href: '/magaza/clone-market', imageUrl: '/images/shortcuts/baby-turco.jpg', placement: 'shortcut' },
  { id: 's3', title: 'Paşabahçe', subtitle: '', href: '/kategori/ev-yasam', imageUrl: '/images/shortcuts/pasabahce.jpg', placement: 'shortcut' },
  { id: 's4', title: 'Bugünün Fırsatları', subtitle: '', href: '/kampanya/hafta-sonu', imageUrl: '/images/shortcuts/bugunun-firsatlari.jpg', placement: 'shortcut' },
  { id: 's5', title: 'Süper Fırsatlar', subtitle: '', href: '/kampanyalar', imageUrl: '/images/shortcuts/super-firsatlar.jpg', placement: 'shortcut' },
  { id: 's6', title: 'Plus Fırsatları', subtitle: '', href: '/kampanyalar', imageUrl: '/images/shortcuts/plus-firsatlari.jpg', placement: 'shortcut' },
  { id: 's7', title: 'Pazarama Sigorta', subtitle: '', href: '/kampanyalar', imageUrl: '/images/shortcuts/sigorta.jpg', placement: 'shortcut' },
  { id: 's8', title: 'Vodafone', subtitle: '', href: '/kampanyalar', imageUrl: '/images/shortcuts/vodafone.jpg', placement: 'shortcut' },
  { id: 's9', title: 'Shop and Miles', subtitle: '', href: '/hesabim/puanlarim', imageUrl: '/images/shortcuts/shop-and-miles.jpg', placement: 'shortcut' },
  { id: 's10', title: 'Pazarama Tatil', subtitle: '', href: '/kampanyalar', imageUrl: '/images/shortcuts/pazarama-tatil.jpg', placement: 'shortcut' },
  { id: 's11', title: 'Pazarama Pet', subtitle: '', href: '/kategori/petshop', imageUrl: '/images/shortcuts/pazarama-pet.jpg', placement: 'shortcut' },
  { id: 's12', title: 'Pazarama Market', subtitle: '', href: '/kategori/supermarket', imageUrl: '/images/shortcuts/hali-market.jpg', placement: 'shortcut' },
]

const suggestions = ['kulaklık', 'tişört', 'kahve', 'mama', 'sneaker', 'defter', 'krem', 'süpürge']

const cms = {
  hakkimizda: { slug: 'hakkimizda', title: 'Hakkımızda', body: 'Bu site, web programlama dersi için hazırlanmış eğitim amaçlı bir ön yüz klonudur. Gerçek satış yapılmaz.' },
  sss: { slug: 'sss', title: 'Sıkça Sorulan Sorular', body: 'Siparişler simüle edilir. Ödeme tahsil edilmez. Kargo takibi örnek durumlarla gösterilir.' },
  iletisim: { slug: 'iletisim', title: 'İletişim', body: 'Destek formu eğitim demosudur. Gönderilen mesajlar kaydedilmez.' },
  gizlilik: { slug: 'gizlilik', title: 'Gizlilik Politikası', body: 'Demo hesap verileri Firebase üzerinde, yalnızca ilgili kullanıcının erişimine açık tutulur.' },
  iade: { slug: 'iade', title: 'İade ve Değişim', body: 'İade süreci simüle edilir. Gerçek kargo oluşturulmaz.' },
  'kullanim-kosullari': { slug: 'kullanim-kosullari', title: 'Kullanım Koşulları', body: 'Proje yayımlanmaz ve ticari kullanılmaz.' },
}

writeFileSync(join(root, 'categories.json'), JSON.stringify(categories, null, 2))
writeFileSync(join(root, 'brands.json'), JSON.stringify([...brands, ...extraBrands], null, 2))
writeFileSync(join(root, 'sellers.json'), JSON.stringify([...sellers, ...extraSellers], null, 2))
writeFileSync(join(root, 'products.json'), JSON.stringify([...products, ...extraProducts], null, 2))
writeFileSync(join(root, 'campaigns.json'), JSON.stringify([...campaigns, ...extraCampaigns], null, 2))
writeFileSync(join(root, 'banners.json'), JSON.stringify(banners, null, 2))
writeFileSync(join(root, 'suggestions.json'), JSON.stringify(suggestions, null, 2))
writeFileSync(join(root, 'cms.json'), JSON.stringify(cms, null, 2))
console.log(JSON.stringify({ products: products.length, categories: categories.length, brands: brands.length }))
