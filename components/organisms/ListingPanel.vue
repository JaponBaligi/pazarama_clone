<script setup lang="ts">
import type { Facets, Product } from '~/types/catalog'

defineProps<{
  title: string
  pending: boolean
  error: unknown
  products: Product[]
  facets: Facets
  page: number
  totalPages: number
  brand: string
  color: string
  size: string
  sort: string
  minPrice: string
  maxPrice: string
}>()
defineEmits<{
  brand: [value: string]
  color: [value: string]
  size: [value: string]
  sort: [value: string]
  page: [value: number]
  price: [payload: { minPrice: string; maxPrice: string }]
}>()
const ui = useUiStore()
</script>

<template>
  <div class="container listing">
    <div class="listing__head">
      <h1 class="page-title">{{ title }}</h1>
      <BaseButton class="listing__filter-btn" variant="ghost" @click="ui.filterDrawerOpen = true">Filtrele</BaseButton>
    </div>
    <div v-if="pending" class="listing__skeleton">
      <BaseSkeleton v-for="index in 8" :key="index" />
    </div>
    <EmptyState v-else-if="error" title="Liste yüklenemedi" text="API bağlantısını kontrol edin." />
    <div v-else class="listing__body">
      <div v-if="ui.filterDrawerOpen" class="listing__overlay" @click="ui.filterDrawerOpen = false" />
      <FilterSidebar
        class="listing__filters"
        :class="{ 'listing__filters--open': ui.filterDrawerOpen }"
        :facets="facets"
        :brand="brand"
        :color="color"
        :size="size"
        :sort="sort"
        :min-price="minPrice"
        :max-price="maxPrice"
        @update:brand="$emit('brand', $event)"
        @update:color="$emit('color', $event)"
        @update:size="$emit('size', $event)"
        @update:sort="$emit('sort', $event)"
        @price="$emit('price', $event)"
      />
      <div>
        <EmptyState v-if="!products.length" title="Ürün yok" text="Bu filtrelerle sonuç bulunamadı." />
        <ProductGrid v-else :products="products" />
        <PaginationBar :page="page" :total-pages="totalPages" @change="$emit('page', $event)" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.listing__head { display: flex; justify-content: space-between; align-items: center; }
.listing__body { display: grid; gap: 16px; }
.listing__filter-btn { display: inline-flex; }
.listing__filters { display: none; }
.listing__overlay { display: none; }
.listing__skeleton { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.listing__skeleton :deep(.skeleton) { height: 220px; }
@media (min-width: 768px) {
  .listing__skeleton { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 900px) {
  .listing__body { grid-template-columns: 240px 1fr; }
  .listing__filters { display: block; }
  .listing__filter-btn { display: none; }
  .listing__skeleton { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (max-width: 899px) {
  .listing__filters--open {
    display: block;
    position: fixed;
    inset: 0 auto 0 0;
    width: min(100%, 320px);
    z-index: 45;
    overflow: auto;
    border-radius: 0;
  }
  .listing__overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.35);
    z-index: 44;
  }
}
</style>
