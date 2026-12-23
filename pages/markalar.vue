<script setup lang="ts">
import type { Brand } from '~/types/catalog'

const { data, pending, error } = await useAsyncData('brands-index', () => useApi().get<Brand[]>('/api/brands'))
usePageSeo('Tüm Markalar | Pazarama', 'Pazarama marka listesi')
</script>

<template>
  <div class="container brands-page">
    <h1>Tüm Markalar</h1>
    <BaseSpinner v-if="pending" />
    <EmptyState v-else-if="error" title="Markalar yüklenemedi" text="API bağlantısını kontrol edin." />
    <EmptyState v-else-if="!(data || []).length" title="Marka yok" text="Listelenecek marka bulunmuyor." />
    <div v-else class="brands-page__grid">
      <NuxtLink v-for="brand in data || []" :key="brand.id" :to="`/marka/${brand.slug}`">{{ brand.name }}</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.brands-page { padding: 16px 0 40px; }
.brands-page h1 { margin: 0 0 16px; font-size: 22px; }
.brands-page__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.brands-page__grid a {
  min-height: 48px;
  display: grid;
  place-items: center;
  border: 1px solid var(--pz-border);
  border-radius: 6px;
  background: #fff;
  font-size: 13px;
  font-weight: 700;
}
@media (min-width: 768px) {
  .brands-page__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (min-width: 1100px) {
  .brands-page__grid { grid-template-columns: repeat(6, minmax(0, 1fr)); }
}
</style>
