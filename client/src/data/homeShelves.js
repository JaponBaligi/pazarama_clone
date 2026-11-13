/** Live home shelf chrome scraped via CDP (pazarama.com 2026-11-13). */

import { homeDynamicShelfProducts } from './homeDynamicShelfProducts.js'
import { homeTitledShelfProducts } from './homeTitledShelfProducts.js'

export { homeDynamicShelfProducts, homeTitledShelfProducts }

/**
 * Live order (below promo strip):
 * 1) titled carousels (Koton…)
 * 2) dynamic banner+brand shelves
 * 3) Öne Çıkanlar titled
 * 4) Öne Çıkan Kategoriler (FeaturedCategoriesShelf)
 * 5) Popüler Mağazalar → [Reklam] Öne Çıkan Ürünler → Yudum/Einhell repeats
 * 6) Alışveriş / Ev Yaşam / … Fırsatları banner grids (homeTail.js)
 * Live home ends at Fırsatları → footer (no handoff carousels).
 */

/** Title + Tümü + horizontal product carousel (e.g. Koton'da Kasım Fırsatları!). */
export const homeTitledShelves = [
  {
    key: 'koton',
    title: "Koton'da Kasım Fırsatları!",
    to: '/magaza/koton',
    products: homeTitledShelfProducts.koton || [],
  },
]

/** Banner + brand-rail shelves with scraped live product payloads. */
export const homeDynamicShelves = [
  {
    key: 'bingo-familia',
    tumuTo: '/supermarket-k-K11',
    bannerImg: 'https://img.pzrmcdn.com/store/banners/tjqupx3fx7yfwscmrlizc.jpg',
    products: homeDynamicShelfProducts['bingo-familia'],
    brands: [
      {
        alt: 'Bingo',
        img: 'https://img.pzrmcdn.com/store/banners/frzfksgqe8_eqznsjstw9.png',
        to: '/supermarket-k-K11',
      },
      {
        alt: 'Familia',
        img: 'https://img.pzrmcdn.com/store/banners/7qrdphxoic0cathigsdmf.jpg',
        to: '/supermarket-k-K11',
      },
    ],
  },
  {
    key: 'lattafa',
    tumuTo: '/magaza/lattafa-turkiye',
    bannerImg: 'https://img.pzrmcdn.com/store/banners/hkg3jtn_kibrigwk0ysw.png',
    products: homeDynamicShelfProducts.lattafa,
    brands: [
      {
        alt: 'Lattafa',
        img: 'https://img.pzrmcdn.com/store/banners/5lvgufd3ighbuybtkwc.png',
        to: '/magaza/lattafa-turkiye',
      },
    ],
  },
  {
    key: 'flormar',
    tumuTo: '/magaza/flormar',
    bannerImg: 'https://img.pzrmcdn.com/store/banners/8ijviit0qh5dldzmhkv3v.jpg',
    products: homeDynamicShelfProducts.flormar,
    brands: [
      {
        alt: 'Flormar',
        img: 'https://img.pzrmcdn.com/store/banners/u_q_t4cbavp76nl3gkhgb.png',
        to: '/magaza/flormar',
      },
    ],
  },
  {
    key: 'yudum',
    tumuTo: '/supermarket-k-K11',
    bannerImg: 'https://img.pzrmcdn.com/store/banners/oykhd4fwpwdqa_ldsaovs.jpg',
    products: homeDynamicShelfProducts.yudum,
    brands: [
      {
        alt: 'Yudum',
        img: 'https://img.pzrmcdn.com/store/banners/xbjzw_a2riv_acugpgf.png',
        to: '/supermarket-k-K11',
      },
    ],
  },
  {
    key: 'einhell',
    tumuTo: '/elektronik-k-K04',
    bannerImg: 'https://img.pzrmcdn.com/store/banners/fnqnqjg70yxk9zsvblig.png',
    products: homeDynamicShelfProducts.einhell,
    brands: [
      {
        alt: 'Einhell',
        img: 'https://img.pzrmcdn.com/store/banners/piyxppmnqk9wbwd9j0ii.png',
        to: '/elektronik-k-K04',
      },
    ],
  },
]

/** After dynamic shelves on live: Öne Çıkanlar carousel. */
export const homeAfterDynamicTitledShelves = [
  {
    key: 'one-cikanlar',
    title: 'Öne Çıkanlar',
    to: '/firsatlar',
    products: homeTitledShelfProducts['one-cikanlar'] || [],
  },
]

/** Öne Çıkan Kategoriler — live tab labels + PLP codes. */
export const homeFeaturedCategories = [
  { label: 'Elektronik', slug: 'elektronik', to: '/elektronik-k-K04' },
  { label: 'Ev, Yaşam, Yapı Market', slug: 'ev-yasam-yapi-market', to: '/ev-yasam-yapi-market-k-K05' },
  { label: 'Anne Bebek', slug: 'anne-bebek', to: '/anne-bebek-k-K01' },
  { label: 'Cep Telefonu ve Aksesuar', slug: 'cep-telefonu-ve-aksesuar', to: '/cep-telefonu-ve-aksesuar-k-K03' },
  { label: 'Ayakkabı, Çanta', slug: 'ayakkabi-canta-ve-aksesuar', to: '/ayakkabi-canta-ve-aksesuar-k-K02' },
  { label: 'Kitap, Kırtasiye, Hobi, Oyuncak', slug: 'kitap-kirtasiye-hobi-oyuncak', to: '/kitap-kirtasiye-hobi-oyuncak-k-K06' },
  { label: 'Kişisel Bakım ve Kozmetik', slug: 'kisisel-bakim-ve-kozmetik', to: '/kisisel-bakim-ve-kozmetik-k-K07' },
  { label: 'Moda', slug: 'moda', to: '/moda-k-K08' },
  { label: 'Otomobil, Motosiklet', slug: 'otomobil-motosiklet-ve-aksesuarlari', to: '/otomobil-motosiklet-ve-aksesuarlari-k-K12' },
  { label: 'Oyun, Konsol ve Dijital Servisler', slug: 'oyun-konsol-ve-dijital-servisler', to: '/oyun-konsol-ve-dijital-servisler-k-K09' },
  { label: 'Spor ve Outdoor', slug: 'spor-ve-outdoor', to: '/spor-ve-outdoor-k-K10' },
  { label: 'Süpermarket', slug: 'supermarket', to: '/supermarket-k-K11' },
]

export const STAMP_PLUS =
  'https://img.pzrmcdn.com/mnresize/160/160/store/banners/h5zygzbway72tdlj5sbko_v2.png'
export const STAMP_TROY =
  'https://img.pzrmcdn.com/mnresize/160/160/store/banners/Troy1250uzeri250indirim.png'
