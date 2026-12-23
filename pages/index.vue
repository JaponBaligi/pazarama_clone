<script setup lang="ts">
import type { ApiListResponse } from '~/types/api'
import type { Campaign, Category, Product } from '~/types/catalog'

interface HomeShelf {
  category: Category
  products: Product[]
}

const shortcutPhotos: Record<string, string> = {
  elektronik: '/images/photos/urun-elektronik.jpg',
  moda: '/images/photos/urun-moda.jpg',
  'ev-yasam': '/images/photos/urun-ev.jpg',
  supermarket: '/images/photos/urun-market.jpg',
  kozmetik: '/images/photos/urun-kozmetik.jpg',
  spor: '/images/photos/urun-spor.jpg',
  'anne-bebek': '/images/photos/urun-bebek.jpg',
  kitap: '/images/photos/urun-kitap.jpg',
  ayakkabi: '/images/photos/urun-ayakkabi.jpg',
  petshop: '/images/photos/urun-pet.jpg',
  otomotiv: '/images/photos/urun-oto.jpg',
  'cep-telefonu': '/images/photos/urun-elektronik.jpg',
  'oyun-konsol': '/images/photos/urun-oyuncak.jpg',
}

const promoPhotos = [
  '/images/photos/promo-1.jpg',
  '/images/photos/promo-2.jpg',
  '/images/photos/promo-3.jpg',
  '/images/photos/promo-4.jpg',
]

const catalog = useCatalogStore()
const { pending, error } = await useAsyncData('home', () => catalog.hydrateHome())
const { data: campaigns } = await useAsyncData('home-campaigns', () => useApi().get<Campaign[]>('/api/campaigns'))
const { data: superHours } = await useAsyncData('home-super-hours', () => useApi().get<ApiListResponse<Product>>('/api/products?deal=1&pageSize=40'))
const { data: sponsoredShelves } = await useAsyncData('home-sponsored-shelves', async () => {
  const api = useApi()
  return Promise.all(catalog.sponsoredShelves.map(async (banner) => {
    const group = String(banner.group || '')
    let products: Product[] = []
    if (group === 'xint') {
      products = (await api.get<ApiListResponse<Product>>('/api/products?seller=xint&pageSize=12')).items
    } else if (banner.href.startsWith('/firsat/')) {
      const campaign = await api.get<Campaign>(`/api/campaigns/${banner.href.replace('/firsat/', '')}`)
      products = campaign.items || []
    } else if (group === 'elektronik') {
      const campaign = await api.get<Campaign>('/api/campaigns/elektronik-vitrin')
      products = campaign.items || []
    }
    return {
      banner,
      products,
      brands: catalog.sponsoredBrands(group),
    }
  }))
})
const { data: shelves } = await useAsyncData('home-shelves', async () => {
  const api = useApi()
  const rows = await Promise.all(catalog.categories.map(async (category) => {
    const result = await api.get<ApiListResponse<Product>>(`/api/products?category=${category.slug}&pageSize=8`)
    return { category, products: result.items } satisfies HomeShelf
  }))
  return rows
})

function shortcutPhoto(slug: string) {
  return shortcutPhotos[slug] || '/images/photos/hero-moda.jpg'
}

usePageSeo('Pazarama.com - Online Alışveriş Sitesi', 'Eğitim amaçlı e-ticaret vitrini')
</script>

<template>
  <div class="home">
    <div v-if="pending" class="container home__skeleton">
      <BaseSkeleton />
      <BaseSkeleton />
    </div>
    <EmptyState v-else-if="error" title="Vitrin yüklenemedi" text="Katalog API'sinin çalıştığından emin olun." />
    <template v-else>
      <section class="shortcuts" aria-label="Kısayollar">
        <NuxtLink
          v-for="item in catalog.shortcuts"
          :key="item.id"
          class="shortcut"
          :to="item.href"
          :aria-label="item.title"
        >
          <img :src="item.imageUrl" :alt="item.title" width="87" height="114">
        </NuxtLink>
      </section>

      <HomeHero
        :hero-banners="catalog.heroBanners"
        :side-banners="catalog.sideBanners"
        :side-promos="catalog.sidePromos"
      />

      <SuperHoursShelf :products="superHours?.items || []" />

      <PopularStoresShelf :stores="catalog.popularStores" />

      <SponsoredShelf
        v-for="shelf in sponsoredShelves || []"
        :key="shelf.banner.id"
        :banner="shelf.banner"
        :products="shelf.products"
        :brands="shelf.brands"
      />

      <div class="container">
        <ProductShelf
          title="Öne çıkanlar"
          to="/arama"
          :products="catalog.featured"
        />
        <ProductShelf
          v-for="shelf in shelves || []"
          :key="shelf.category.id"
          :title="shelf.category.name"
          :to="`/kategori/${shelf.category.slug}`"
          :products="shelf.products"
        />
      </div>

      <section class="container cats">
        <h2>Öne çıkan kategoriler</h2>
        <div class="cats__grid">
          <NuxtLink
            v-for="category in catalog.categories"
            :key="category.id"
            class="cats__item"
            :to="`/kategori/${category.slug}`"
          >
            <img :src="shortcutPhoto(category.slug)" :alt="category.name">
            <span>{{ category.name }}</span>
          </NuxtLink>
        </div>
      </section>

      <section class="container opp">
        <h2>Fırsatlar</h2>
        <div class="opp__grid">
          <NuxtLink
            v-for="(campaign, index) in campaigns || []"
            :key="campaign.id"
            class="opp__card"
            :to="`/kampanya/${campaign.slug}`"
          >
            <img :src="promoPhotos[index % promoPhotos.length]" :alt="campaign.title">
          </NuxtLink>
        </div>
      </section>

      <section class="container brands">
        <h2>Markalar</h2>
        <div class="brands__row">
          <NuxtLink v-for="brand in catalog.brands.slice(0, 18)" :key="brand.id" :to="`/marka/${brand.slug}`">
            {{ brand.name }}
          </NuxtLink>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.home { padding-bottom: 40px; }
.home__skeleton { display: grid; gap: 12px; padding-block: 20px; }
.home__skeleton :deep(.skeleton) { height: 220px; }
.shortcuts {
  display: flex;
  justify-content: flex-start;
  gap: 18px;
  width: min(100%, var(--pz-container));
  margin-inline: auto;
  padding: 29px 15px 24px;
  overflow-x: auto;
  scrollbar-width: none;
}
.shortcuts::-webkit-scrollbar { display: none; }
.shortcut {
  flex: 0 0 var(--pz-shortcut);
  width: var(--pz-shortcut);
  height: var(--pz-shortcut-h);
  border-radius: var(--pz-radius);
  overflow: hidden;
}
.shortcut img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.cats__item img,
.opp__card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cats,
.opp,
.brands { margin-top: 28px; }
.cats h2,
.opp h2,
.brands h2 { margin: 0 0 12px; font-size: 20px; }
.cats__grid,
.opp__grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
}
.cats__item {
  display: grid;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
}
.cats__item img {
  height: 120px;
  border-radius: var(--pz-radius);
}
.opp__card {
  display: block;
  border-radius: var(--pz-radius);
  overflow: hidden;
  aspect-ratio: 16 / 9;
}
.brands__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.brands__row a {
  min-width: 87px;
  height: 52px;
  padding: 0 12px;
  display: grid;
  place-items: center;
  border: 1px solid var(--pz-border);
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
}
@media (max-width: 1100px) {
  .shortcuts {
    width: 100%;
    padding-inline: 16px;
  }
  .cats__grid,
  .opp__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>
