import bcrypt from 'bcryptjs'
import { readFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { pool, query } from './pool.js'
import { migrate } from './schema.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

function slugify(text) {
  return String(text || 'urun')
    .toLowerCase()
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ı', 'i')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Working CDN thumbs (img.pzrmcdn.com) — never use broken cdn.pazarama.com/logo.jpg */
const SAMPLE_IMAGES = [
  'https://img.pzrmcdn.com/mnresize/452/448/asset/8682105924829/images/burattislimfitantipillingtylenmeyapmayanbatoyakaklkardonlupolarerkekpolar5906001-10cbc7d9f-6054-4b01-98c1-e23561be2538.jpg',
  'https://img.pzrmcdn.com/mnresize/452/448/asset/8683634047621/images/burattislimfitantipillingtylenmeyapmayanbatoyakaklkardonlupolarerkekpolar5906001-14dd1158f-dace-4375-b835-e8863f5894f2.jpg',
  'https://img.pzrmcdn.com/mnresize/174/228/store/banners/v6oedwxoobtpit6mv3qpm.jpg',
]

function sampleImage(i) {
  return SAMPLE_IMAGES[i % SAMPLE_IMAGES.length]
}

/** Expand CDN gallery from …-1.jpg → …-2.jpg … for fashion PDPs. */
function expandGalleryUrls(imageUrl, count = 5) {
  if (!imageUrl) return []
  const urls = [imageUrl]
  const m = String(imageUrl).match(/^(.*)-(\d+)(\.[a-zA-Z0-9]+)(\?.*)?$/)
  if (!m) return urls
  const [, stem, start, ext, query = ''] = m
  const startN = Number(start)
  for (let i = startN + 1; i < startN + count; i += 1) {
    urls.push(`${stem}-${i}${ext}${query}`)
  }
  return urls
}

function liveShelfVariants(catSlug, shelfKey) {
  if (catSlug === 'moda' || shelfKey === 'koton') {
    return { colors: ['Siyah'], sizes: ['S', 'M', 'L', 'XL'] }
  }
  return { colors: ['Standart'], sizes: ['Tek Ebat'] }
}

function liveShelfDescription(p, shelfKey) {
  const brand = p.brand || 'Pazarama'
  const name = p.name || 'Ürün'
  if (shelfKey === 'koton' || p.brandSlug === 'koton') {
    return `${brand} ${name}. Günlük kullanım ve özel günler için slim fit kesim; gardırobunuzdaki parçalarla kolayca kombinlenebilir.`
  }
  return `${brand} ${name}. Pazarama vitrininde öne çıkan ürün.`
}

async function seed() {
  await migrate()

  await query(`
    TRUNCATE TABLE
      order_items, orders, wishlists, cart_items, carts, addresses,
      product_images, product_variants, products, cms_pages,
      categories, brands, sellers, users
    RESTART IDENTITY CASCADE
  `)

  const hash = await bcrypt.hash('demo1234', 10)
  const user = (
    await query(
      `INSERT INTO users (email, password_hash, first_name, last_name, phone)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      ['demo@pazarama.local', hash, 'Demo', 'Kullanıcı', '05321234567']
    )
  ).rows[0]

  await query(
    `INSERT INTO addresses (user_id, title, full_name, phone, city, district, line1, is_default)
     VALUES ($1, $2, $3, $4, $5, $6, $7, 1)`,
    [user.id, 'Ev', 'Demo Kullanıcı', '05321234567', 'İstanbul', 'Beşiktaş', 'Levent Mah. Meltem Sok. No:10']
  )

  const categoryRows = [
    ['anne-bebek', 'Anne Bebek', 'K01', 1],
    ['ayakkabi-canta-ve-aksesuar', 'Ayakkabı, Çanta', 'K02', 2],
    ['cep-telefonu-ve-aksesuar', 'Cep Telefonu ve Aksesuar', 'K03', 3],
    ['elektronik', 'Elektronik', 'K04', 4],
    ['ev-yasam-yapi-market', 'Ev, Yaşam, Yapı Market', 'K05', 5],
    ['kitap-kirtasiye-hobi-oyuncak', 'Kitap, Kırtasiye, Hobi, Oyuncak', 'K06', 6],
    ['kisisel-bakim-ve-kozmetik', 'Kişisel Bakım ve Kozmetik', 'K07', 7],
    ['moda', 'Moda', 'K08', 8],
    ['oyun-konsol-ve-dijital-servisler', 'Oyun, Konsol ve Dijital Servisler', 'K09', 9],
    ['spor-ve-outdoor', 'Spor ve Outdoor', 'K10', 10],
    ['supermarket', 'Süpermarket', 'K11', 11],
    ['otomobil-motosiklet-ve-aksesuarlari', 'Otomobil, Motosiklet', 'K12', 12],
    ['pet-shop', 'Pet Shop', 'K11228', 13],
  ]

  const categories = {}
  for (const [slug, name, liveCode, sort] of categoryRows) {
    const { rows } = await query(
      `INSERT INTO categories (slug, name, live_code, sort_order) VALUES ($1, $2, $3, $4) RETURNING id`,
      [slug, name, liveCode, sort]
    )
    categories[slug] = rows[0].id
  }

  const brandRows = [
    ['mavi', 'Mavi'],
    ['apple', 'Apple'],
    ['samsung', 'Samsung'],
    ['nike', 'Nike'],
    ['adidas', 'adidas'],
    ['penti', 'Penti'],
    ['defacto', 'Defacto'],
    ['english-home', 'English Home'],
    ['tefal', 'Tefal'],
    ['lipton', 'Lipton'],
    ['bingo', 'Bingo'],
    ['familia', 'Familia'],
    ['lattafa', 'Lattafa'],
    ['flormar', 'Flormar'],
    ['yudum', 'Yudum'],
    ['einhell', 'Einhell'],
    ['papia', 'Papia'],
    ['hasata', 'Hasata'],
    ['koton', 'Koton'],
    ['komili', 'Komili'],
  ]
  const brands = {}
  for (const [slug, name] of brandRows) {
    const { rows } = await query(`INSERT INTO brands (slug, name) VALUES ($1, $2) RETURNING id`, [
      slug,
      name,
    ])
    brands[slug] = rows[0].id
  }

  const sellerRows = [
    ['mavi', 'Mavi'],
    ['pazarama', 'Pazarama'],
    ['boyner', 'Boyner'],
    ['defacto', 'Defacto'],
    ['gurgencler-apple', 'Gürgençler'],
    ['lattafa-turkiye', 'Lattafa Türkiye'],
    ['flormar', 'Flormar'],
    ['koton', 'Koton'],
  ]
  const sellers = {}
  for (const [slug, name] of sellerRows) {
    const { rows } = await query(`INSERT INTO sellers (slug, name) VALUES ($1, $2) RETURNING id`, [
      slug,
      name,
    ])
    sellers[slug] = rows[0].id
  }

  const fixtures = [
    ['PZR-MAVI-001', 'Pembe Kazak', 'mavi', 'moda', 'mavi', 149999, 169999, 'kadin', 1, 'Pembe pamuklu kazak'],
    ['PZR-MAVI-002', 'Mavi Sporty Lux Bordo Ceket', 'mavi', 'moda', 'mavi', 224999, 249999, 'kadin', 1, 'Oversize bordo ceket'],
    ['PZR-MAVI-003', 'Gri Basic Tişört', 'mavi', 'moda', 'mavi', 67499, 79999, 'kadin', 1, 'Uzun kollu basic tişört'],
    ['PZR-MAVI-004', 'Ekru Kazak', 'mavi', 'moda', 'mavi', 134999, 149999, 'kadin', 1, 'Ekru triko kazak'],
    ['PZR-MAVI-005', 'Gri Polo Tişört', 'mavi', 'moda', 'mavi', 119999, 129999, 'erkek', 1, 'Polo yaka tişört'],
    ['PZR-MAVI-006', 'Jean Ceket Lacivert', 'mavi', 'moda', 'mavi', 187499, 199999, 'unisex', 1, 'Vintage jean ceket'],
    ['PZR-IPHONE-17', 'iPhone 17 Pro 256GB', 'apple', 'cep-telefonu-ve-aksesuar', 'gurgencler-apple', 8999999, 9499999, null, 1, 'Apple Türkiye garantili cep telefonu'],
    ['PZR-S25U', 'Samsung Galaxy S25 Ultra', 'samsung', 'cep-telefonu-ve-aksesuar', 'pazarama', 7499999, 7999999, null, 1, '512 GB Samsung cep telefonu'],
    ['PZR-NIKE-01', 'Nike Revolution Koşu Ayakkabısı', 'nike', 'spor-ve-outdoor', 'boyner', 249999, 299999, 'unisex', 1, 'Hafif koşu ayakkabısı'],
    ['PZR-ADI-01', 'adidas Essentials Sweatshirt', 'adidas', 'spor-ve-outdoor', 'boyner', 179999, 219999, 'erkek', 1, 'Günlük sweatshirt'],
    ['PZR-PENTI-01', 'Penti Kadın Çorap Set', 'penti', 'moda', 'pazarama', 19999, 29999, 'kadin', 1, '3’lü çorap seti'],
    ['PZR-DEF-01', 'Defacto Erkek Gömlek', 'defacto', 'moda', 'defacto', 49999, 69999, 'erkek', 0, 'Klasik kesim gömlek'],
    ['PZR-EH-01', 'English Home Nevresim Takımı', 'english-home', 'ev-yasam-yapi-market', 'pazarama', 89999, 119999, null, 1, 'Çift kişilik nevresim'],
    ['PZR-TEFAL-01', 'Tefal Tava 28 cm', 'tefal', 'ev-yasam-yapi-market', 'pazarama', 129999, 159999, null, 0, 'Yapışmaz tava'],
    ['PZR-LIP-01', 'Lipton Yellow Label 1000g', 'lipton', 'supermarket', 'pazarama', 24999, 29999, null, 1, 'Dökme çay'],
    ['PZR-SAM-TV', 'Samsung 55" 4K Smart TV', 'samsung', 'elektronik', 'pazarama', 2499999, 2799999, null, 1, 'Crystal UHD televizyon'],
    ['PZR-APL-IPAD', 'iPad 11. inç Wi-Fi 128GB', 'apple', 'elektronik', 'gurgencler-apple', 1899999, 1999999, null, 0, 'Tablet'],
    ['PZR-NIKE-02', 'Nike Dri-FIT Tişört', 'nike', 'spor-ve-outdoor', 'boyner', 89999, 109999, 'erkek', 1, 'Antrenman tişörtü'],
    ['PZR-MAVI-007', 'London Premium Jean Pantolon', 'mavi', 'moda', 'mavi', 187499, 199999, 'erkek', 1, 'Tapered jean pantolon'],
    ['PZR-MAVI-008', 'Yarı Fermuarlı Polar Sweatshirt', 'mavi', 'moda', 'mavi', 89999, 99999, 'cocuk', 1, 'Çocuk polar sweatshirt'],
    ['PZR-BEBEK-01', 'Bebek Body 2’li Paket', 'penti', 'anne-bebek', 'pazarama', 34999, 44999, 'bebek', 0, 'Organik pamuk body'],
    ['PZR-KITAP-01', 'Defter A5 Çizgili', 'english-home', 'kitap-kirtasiye-hobi-oyuncak', 'pazarama', 7999, 9999, null, 0, 'Kırtasiye defteri'],
    ['PZR-KOZ-01', 'Nemlendirici Krem 50ml', 'penti', 'kisisel-bakim-ve-kozmetik', 'pazarama', 15999, 19999, null, 1, 'Yüz nemlendirici'],
    ['PZR-PS5', 'PlayStation 5 Konsol', 'samsung', 'oyun-konsol-ve-dijital-servisler', 'pazarama', 2499999, 2699999, null, 1, 'Oyun konsolu'],
    ['PZR-OTO-01', 'Araç Telefon Tutucu', 'tefal', 'otomobil-motosiklet-ve-aksesuarlari', 'pazarama', 29999, 39999, null, 0, 'Manyetik tutucu'],
    ['PZR-PET-01', 'Kedi Maması 2kg', 'lipton', 'pet-shop', 'pazarama', 44999, 54999, null, 1, 'Yetişkin kedi maması'],
    ['PZR-AYK-01', 'Kadın Omuz Çantası', 'defacto', 'ayakkabi-canta-ve-aksesuar', 'defacto', 79999, 99999, 'kadin', 1, 'Günlük çanta'],
    ['PZR-MAVI-009', 'Kırmızı Triko Kazak', 'mavi', 'moda', 'mavi', 134999, 149999, 'kadin', 1, 'Triko kazak'],
    ['PZR-ADI-02', 'adidas Samba Sneaker', 'adidas', 'ayakkabi-canta-ve-aksesuar', 'boyner', 449999, 499999, 'unisex', 1, 'Klasik sneaker'],
    ['PZR-EH-02', 'English Home Havlu Seti', 'english-home', 'ev-yasam-yapi-market', 'pazarama', 59999, 79999, null, 0, '4’lü havlu'],
  ]

  let n = 0
  for (const [sku, name, brand, cat, seller, price, compare, gender, deal, desc] of fixtures) {
    const slug = `${slugify(name)}-${sku.toLowerCase()}-p-${sku.toLowerCase()}`
    const { rows } = await query(
      `INSERT INTO products (
        sku, slug, name, brand_id, category_id, seller_id, description,
        price_kurus, compare_at_kurus, rating, review_count, gender, is_new, is_deal, image_url
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
      RETURNING id`,
      [
        sku,
        slug,
        name,
        brands[brand],
        categories[cat],
        sellers[seller],
        desc,
        price,
        compare,
        4 + (n % 10) / 10,
        50 + n * 17,
        gender,
        n < 8 ? 1 : 0,
        deal,
        sampleImage(n),
      ]
    )
    const productId = rows[0].id
    const colors = deal ? ['Pembe', 'Gri', 'Lacivert'] : ['Siyah', 'Beyaz']
    const sizes = cat === 'moda' || cat === 'spor-ve-outdoor' ? ['XS', 'S', 'M', 'L'] : ['Tek Ebat']
    const seen = new Set()
    for (const color of colors.slice(0, 2)) {
      for (const size of sizes.slice(0, 3)) {
        const key = `${color}|${size}`
        if (seen.has(key)) continue
        seen.add(key)
        await query(
          `INSERT INTO product_variants (product_id, color, size, stock)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (product_id, color, size) DO NOTHING`,
          [productId, color, size, 5 + ((n + color.length) % 20)]
        )
      }
    }
    await query(
      `INSERT INTO product_images (product_id, url, sort_order) VALUES ($1, $2, 0)`,
      [productId, sampleImage(n)]
    )
    n += 1
  }

  // Live home shelf products (titled carousels + dynamic banner shelves) — real CDN images
  const liveFiles = [
    join(__dirname, '../../../client/src/data/homeDynamicShelfProducts.live.json'),
    join(__dirname, '../../../client/src/data/homeTitledShelfProducts.live.json'),
    join(__dirname, '../../../client/src/data/homeSponsoredShelfProducts.live.json'),
  ]

  const shelfCategory = {
    'bingo-familia': 'supermarket',
    lattafa: 'kisisel-bakim-ve-kozmetik',
    flormar: 'kisisel-bakim-ve-kozmetik',
    yudum: 'supermarket',
    einhell: 'elektronik',
    koton: 'moda',
    'one-cikanlar': 'supermarket',
    'sponsored-one-cikan-urunler': 'moda',
  }
  const shelfSeller = {
    'bingo-familia': 'pazarama',
    lattafa: 'lattafa-turkiye',
    flormar: 'flormar',
    yudum: 'pazarama',
    einhell: 'pazarama',
    koton: 'koton',
    'one-cikanlar': 'pazarama',
    'sponsored-one-cikan-urunler': 'pazarama',
  }

  let liveN = 0
  for (const livePath of liveFiles) {
    let livePayload = { products: {} }
    try {
      livePayload = JSON.parse(readFileSync(livePath, 'utf8'))
    } catch (err) {
      console.warn('Live shelf scrape JSON missing, skipping:', livePath, err.message)
      continue
    }

    for (const [shelfKey, products] of Object.entries(livePayload.products || {})) {
      const catSlug = shelfCategory[shelfKey] || 'supermarket'
      for (const p of products) {
        if (!p?.name || !p?.imageUrl || !p?.slug) continue
        const brandKey = (p.brandSlug || 'pazarama').toLowerCase()
        if (!brands[brandKey]) {
          const { rows: bRows } = await query(
            `INSERT INTO brands (slug, name) VALUES ($1, $2)
             ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
             RETURNING id`,
            [brandKey, p.brand || brandKey]
          )
          brands[brandKey] = bRows[0].id
        }
        const sellerSlug = (p.brandSlug || shelfSeller[shelfKey] || 'pazarama').toLowerCase()
        if (!sellers[sellerSlug]) {
          const { rows: sRows } = await query(
            `INSERT INTO sellers (slug, name) VALUES ($1, $2)
             ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
             RETURNING id`,
            [sellerSlug, p.brand || sellerSlug]
          )
          sellers[sellerSlug] = sRows[0].id
        }
        const price = Number(p.priceKurus) || 9999
        const compare = Number(p.compareAtKurus) || null
        const sku = String(p.sku || `LIVE-${shelfKey}-${liveN}`).slice(0, 64)
        const slug = String(p.slug).slice(0, 220)
        let productId
        const { colors: liveColors, sizes: liveSizes } = liveShelfVariants(catSlug, shelfKey)
        const galleryCount = catSlug === 'moda' || shelfKey === 'koton' ? 5 : 1
        const galleryUrls = expandGalleryUrls(p.imageUrl, galleryCount)
        try {
          const { rows } = await query(
            `INSERT INTO products (
              sku, slug, name, brand_id, category_id, seller_id, description,
              price_kurus, compare_at_kurus, rating, review_count, gender, is_new, is_deal, image_url
            ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
            ON CONFLICT (sku) DO UPDATE SET
              slug = EXCLUDED.slug,
              name = EXCLUDED.name,
              description = EXCLUDED.description,
              image_url = EXCLUDED.image_url,
              price_kurus = EXCLUDED.price_kurus,
              compare_at_kurus = EXCLUDED.compare_at_kurus,
              is_deal = 1
            RETURNING id`,
            [
              sku,
              slug,
              p.name,
              brands[brandKey],
              categories[catSlug],
              sellers[sellerSlug] || sellers.pazarama,
              liveShelfDescription(p, shelfKey),
              price,
              compare,
              4.5,
              100 + liveN * 3,
              null,
              0,
              1,
              p.imageUrl,
            ]
          )
          productId = rows[0].id
        } catch (err) {
          console.warn('skip live product', sku, err.message)
          continue
        }
        for (const color of liveColors) {
          for (const size of liveSizes) {
            await query(
              `INSERT INTO product_variants (product_id, color, size, stock)
               VALUES ($1, $2, $3, $4)
               ON CONFLICT (product_id, color, size) DO NOTHING`,
              [productId, color, size, 25]
            )
          }
        }
        for (let gi = 0; gi < galleryUrls.length; gi += 1) {
          await query(
            `INSERT INTO product_images (product_id, url, sort_order) VALUES ($1, $2, $3)`,
            [productId, galleryUrls[gi], gi]
          )
        }
        liveN += 1
      }
    }
  }
  console.log(`Live shelf products seeded: ${liveN}`)

  await query(
    `INSERT INTO cms_pages (slug, title, body, section) VALUES
      ('pazarama-plus', 'Pazarama Plus', 'Plus üyelik avantajları — ödev stub. Kampanya ve faturalama canlı sistemde değildir.', 'plus'),
      ('iade-sureci', 'İade Süreci', 'Ürünü teslim aldıktan sonra iade koşulları bu sayfada özetlenir (stub).', 'yardim'),
      ('kvkk', 'KVKK', 'Kişisel verilerin korunması aydınlatma metni (stub).', 'yasal'),
      ('dijital-asistan', 'Dijital Asistan', 'Pazarama dijital asistan hakkında bilgilendirme (stub).', 'yardim'),
      ('satis-yapin', 'Satış Yapın', 'Pazarama''da satıcı olmak için bilgilendirme (stub).', 'kurumsal'),
      ('fulfillment', 'Fulfillment', 'Depolama ve kargo fulfillment hizmetleri (stub).', 'kurumsal'),
      ('sigorta', 'Sigorta', 'Alışveriş ve ürün sigortası kampanyaları (stub).', 'kampanya'),
      ('maximum-pazaramapuan', 'Maximum Pazarama Puan', 'Banka puan kampanyası özeti (stub).', 'kampanya'),
      ('banka-kampanyalari', 'Banka Kampanyaları', 'Güncel banka kampanyaları listesi (stub).', 'kampanya'),
      ('vakifbank-worldcard-ekstre-indirimi', 'VakıfBank Worldcard', 'Ekstre indirimi kampanyası (stub).', 'kampanya'),
      ('hediye-puan-pluxee-ile-ode', 'Hediye Puan Pluxee ile Öde', 'Pluxee hediye puan ile ödeme kampanyası (stub).', 'kampanya'),
      ('pet-shop', 'Pati Kart', 'Pet shop Pati Kart kampanyası (stub).', 'kampanya'),
      ('blog', 'Pazarama Blog', 'Blog yazıları yakında (stub).', 'kurumsal'),
      ('ihlal', 'İhlal Bildirimi', 'İhlal bildirimi formu bilgilendirmesi (stub).', 'yasal'),
      ('hakkimizda', 'Hakkımızda', 'Pazarama hakkında (stub).', 'kurumsal'),
      ('basinda-biz', 'Basında Biz', 'Basın yansımaları (stub).', 'kurumsal'),
      ('islem-rehberi', 'İşlem Rehberi', 'Alışveriş işlem rehberi (stub).', 'yardim'),
      ('sikca-sorulan-sorular', 'Sıkça Sorulan Sorular', 'SSS (stub).', 'yardim'),
      ('kampanya-kupon-kullanimlari', 'Kampanya Kupon Kullanımları', 'Kupon kullanım kuralları (stub).', 'yardim'),
      ('guvenlik-ipuclari', 'Güvenlik İpuçları', 'Güvenli alışveriş ipuçları (stub).', 'yardim'),
      ('urun-guvenligi', 'Ürün Güvenliği', 'Ürün güvenliği bilgilendirmesi (stub).', 'yardim'),
      ('urun-kurulum-rehberi', 'Ürün Kurulum Rehberi', 'Kurulum rehberi (stub).', 'yardim'),
      ('urunumu-nasil-iade-edebilirim', 'Ürünümü Nasıl İade Edebilirim?', 'İade süreci özeti (stub).', 'yardim'),
      ('urun-geri-cekme-bilgilendirmeleri', 'Ürün Geri Çekme Bilgilendirmeleri', 'Geri çekme duyuruları (stub).', 'yasal'),
      ('markalar', 'Tüm Markalar', 'Marka listesi yakında (stub).', 'kurumsal'),
      ('gizlilik-politikasi', 'Gizlilik Politikası', 'Gizlilik politikası metni (stub).', 'yasal'),
      ('kullanim-kosullari', 'Kullanım Koşulları', 'Site kullanım koşulları (stub).', 'yasal'),
      ('mesafeli-satis-sozlesmesi', 'Mesafeli Satış Sözleşmesi', 'Mesafeli satış sözleşmesi (stub).', 'yasal'),
      ('cerez-politikasi', 'Çerez Politikası', 'Çerez kullanım politikası (stub).', 'yasal'),
      ('iletisim', 'İletişim', 'İletişim bilgileri (stub).', 'kurumsal')`
  )

  const count = (await query('SELECT COUNT(*)::int AS c FROM products')).rows[0].c
  console.log(`Seed complete: ${count} products, demo@pazarama.local / demo1234`)
  await pool.end()
}

seed().catch(async (err) => {
  console.error(err)
  await pool.end()
  process.exit(1)
})
