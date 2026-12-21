import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')
mkdirSync(root, { recursive: true })

const categories = [
  { id: 'elektronik', slug: 'elektronik', name: 'Elektronik', parentId: null },
  { id: 'moda', slug: 'moda', name: 'Moda', parentId: null },
  { id: 'ev-yasam', slug: 'ev-yasam', name: 'Ev ve Yaşam', parentId: null },
  { id: 'supermarket', slug: 'supermarket', name: 'Süpermarket', parentId: null },
  { id: 'kozmetik', slug: 'kozmetik', name: 'Kozmetik', parentId: null },
  { id: 'spor', slug: 'spor', name: 'Spor', parentId: null },
  { id: 'anne-bebek', slug: 'anne-bebek', name: 'Anne ve Bebek', parentId: null },
  { id: 'kitap', slug: 'kitap', name: 'Kitap ve Kırtasiye', parentId: null },
  { id: 'ayakkabi', slug: 'ayakkabi', name: 'Ayakkabı ve Çanta', parentId: null },
  { id: 'petshop', slug: 'petshop', name: 'Pet Shop', parentId: null },
  { id: 'otomotiv', slug: 'otomotiv', name: 'Otomotiv', parentId: null },
  { id: 'oyuncak', slug: 'oyuncak', name: 'Oyuncak', parentId: null },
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
  moda: ['Basic Tişört', 'Oversize Sweatshirt', 'Slim Jean', 'Keten Gömlek', 'Trençkot', 'Eşofman Takımı', 'Triko Kazak', 'Kargo Pantolon', 'Polo Yaka Tişört', 'Şişme Yelek'],
  'ev-yasam': ['Nevresim Takımı', 'Tava 28 cm', 'Saklama Kabı Seti', 'Masa Lambası', 'Havlu Seti', 'Elektrikli Süpürge', 'Ütü', 'Kahve Makinesi', 'Çaydanlık', 'Yastık'],
  supermarket: ['Filtre Kahve 1 kg', 'Zeytinyağı 1 L', 'Makarna 500 g', 'Süt 1 L', 'Yulaf Ezmesi', 'Bulaşık Deterjanı', 'Kağıt Havlu', 'Siyah Çay 1 kg', 'Bal 850 g', 'Pirinç 2 kg'],
  kozmetik: ['Nemlendirici Krem', 'Güneş Kremi SPF50', 'Şampuan 400 ml', 'Dudak Balmı', 'Yüz Temizleme Jeli', 'El Kremi', 'Deodorant', 'Saç Kremi', 'Parfüm 50 ml', 'Maskara'],
  spor: ['Koşu Ayakkabısı', 'Yoga Matı', 'Dambıl Seti', 'Spor Çantası', 'Atlama İpi', 'Fitness Eldiveni', 'Termos 750 ml', 'Antrenman Tişörtü', 'Direnç Bandı', 'Bisiklet Kaskı'],
  'anne-bebek': ['Bebek Body', 'Islak Mendil', 'Biberon Seti', 'Bebek Bezi', 'Mama Önlüğü', 'Uyku Tulumu', 'Emzik Seti', 'Bebek Şampuanı', 'Puset Örtüsü', 'Diş Kaşıyıcı'],
  kitap: ['Çizgili Defter', 'Roman Seti', 'Boya Kalemi 24’lü', 'Ajanda 2026', 'Sırt Çantası', 'Dolma Kalem', 'Çocuk Masalı', 'Sözlük', 'Yapışkan Not', 'Cetvel Seti'],
  ayakkabi: ['Günlük Sneaker', 'Klasik Loafer', 'Bot', 'Sandalet', 'Omuz Çantası', 'Sırt Çantası Deri', 'Cüzdan', 'Kemer', 'Topuklu Ayakkabı', 'Ev Terliği'],
  petshop: ['Kedi Maması 2 kg', 'Köpek Maması 3 kg', 'Kedi Kumu', 'Tasma', 'Oyuncak Top', 'Mama Kabı', 'Tırmalama Tahtası', 'Şampuan Pet', 'Ödül Maması', 'Taşıma Çantası'],
  otomotiv: ['Telefon Tutucu', 'Araç Şarjı', 'Cam Suyu', 'Oto Kokusu', 'Bagaj Organizer', 'Güneşlik', 'Lastik Parlatıcı', 'Acil Set', 'Koltuk Kılıfı', 'Paspas Takımı'],
  oyuncak: ['Yapı Blokları', 'Puzzle 500 Parça', 'Uzaktan Kumandalı Araba', 'Peluş Ayı', 'Masa Oyunu', 'Su Tabancası', 'Mutfak Seti', 'Robot Figür', 'Boyama Seti', 'Scooter'],
}

const brandByCategory = {
  elektronik: 'nova',
  moda: 'lina',
  'ev-yasam': 'evora',
  supermarket: 'marketia',
  kozmetik: 'purelia',
  spor: 'aktive',
  'anne-bebek': 'minisoft',
  kitap: 'folio',
  ayakkabi: 'adim',
  petshop: 'pati',
  otomotiv: 'rota',
  oyuncak: 'oyunla',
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

const banners = [
  { id: 'b1', title: 'Elektronikte örnek fırsat', subtitle: 'Kulaklık ve saatlerde vitrin', href: '/kategori/elektronik', imageUrl: '/images/banners/hero-1.svg' },
  { id: 'b2', title: 'Moda seçkisi', subtitle: 'Yeni sezon örnek parçalar', href: '/kategori/moda', imageUrl: '/images/banners/hero-2.svg' },
  { id: 'b3', title: 'Ev yenileme', subtitle: 'Mutfak ve yaşam ürünleri', href: '/kampanya/ev-yenileme', imageUrl: '/images/banners/hero-3.svg' },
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
writeFileSync(join(root, 'brands.json'), JSON.stringify(brands, null, 2))
writeFileSync(join(root, 'sellers.json'), JSON.stringify(sellers, null, 2))
writeFileSync(join(root, 'products.json'), JSON.stringify(products, null, 2))
writeFileSync(join(root, 'campaigns.json'), JSON.stringify(campaigns, null, 2))
writeFileSync(join(root, 'banners.json'), JSON.stringify(banners, null, 2))
writeFileSync(join(root, 'suggestions.json'), JSON.stringify(suggestions, null, 2))
writeFileSync(join(root, 'cms.json'), JSON.stringify(cms, null, 2))
console.log(JSON.stringify({ products: products.length, categories: categories.length, brands: brands.length }))
