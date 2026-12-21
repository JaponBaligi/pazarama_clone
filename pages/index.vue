<script setup lang="ts">
import type { Campaign } from '~/types/catalog'
const catalog = useCatalogStore()
const { pending, error } = await useAsyncData('home', () => catalog.hydrateHome())
const { data: campaigns } = await useAsyncData('home-campaigns', () => useApi().get<Campaign[]>('/api/campaigns'))
usePageSeo('Pazar Clone | Ana sayfa', 'Eğitim amaçlı e-ticaret vitrini')
</script>

<template>
  <div class="container home">
    <div v-if="pending" class="home__skeleton">
      <BaseSkeleton />
      <BaseSkeleton />
    </div>
    <EmptyState v-else-if="error" title="Vitrin yüklenemedi" text="Katalog API'sinin çalıştığından emin olun." />
    <template v-else>
      <HeroCarousel :banners="catalog.banners" />
      <section>
        <h2>Kategoriler</h2>
        <div class="chips">
          <NuxtLink v-for="category in catalog.categories" :key="category.id" :to="`/kategori/${category.slug}`">
            <BaseTag :text="category.name" />
          </NuxtLink>
        </div>
      </section>
      <section>
        <h2>Markalar</h2>
        <div class="chips">
          <NuxtLink v-for="brand in catalog.brands" :key="brand.id" :to="`/marka/${brand.slug}`">
            <BaseTag :text="brand.name" />
          </NuxtLink>
        </div>
      </section>
      <section>
        <h2>Kampanyalar</h2>
        <div class="campaigns">
          <NuxtLink v-for="campaign in campaigns || []" :key="campaign.id" class="card campaign" :to="`/kampanya/${campaign.slug}`">
            <strong>{{ campaign.title }}</strong>
            <p class="muted">{{ campaign.description }}</p>
          </NuxtLink>
        </div>
      </section>
      <section>
        <h2>Öne çıkanlar</h2>
        <ProductGrid :products="catalog.featured" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.home { display: grid; gap: 24px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.campaigns { display: grid; gap: 12px; }
.campaign { padding: 16px; }
.home__skeleton { display: grid; gap: 12px; }
.home__skeleton :deep(.skeleton) { height: 220px; }
@media (min-width: 768px) {
  .campaigns { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1100px) {
  .campaigns { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>
