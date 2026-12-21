<script setup lang="ts">
import type { Facets } from '~/types/catalog'
defineProps<{
  facets: Facets
  brand: string
  color: string
  size: string
  sort: string
  minPrice: string
  maxPrice: string
}>()
defineEmits<{
  'update:brand': [value: string]
  'update:color': [value: string]
  'update:size': [value: string]
  'update:sort': [value: string]
  price: [payload: { minPrice: string; maxPrice: string }]
}>()
</script>

<template>
  <aside class="filters card">
    <FilterGroup
      title="Sıralama"
      :model-value="sort"
      :options="[
        { value: 'popular', label: 'Popüler' },
        { value: 'price_asc', label: 'Fiyat artan' },
        { value: 'price_desc', label: 'Fiyat azalan' },
        { value: 'rating', label: 'Puan' },
      ]"
      @update:model-value="$emit('update:sort', $event)"
    />
    <PriceFilter :min-price="minPrice" :max-price="maxPrice" @apply="$emit('price', $event)" />
    <FilterGroup
      title="Marka"
      :model-value="brand"
      :options="[{ value: '', label: 'Tümü' }, ...facets.brands.map((item) => ({ value: item.slug || item.name, label: `${item.name} (${item.count})` }))]"
      @update:model-value="$emit('update:brand', $event)"
    />
    <FilterGroup
      title="Renk"
      :model-value="color"
      :options="[{ value: '', label: 'Tümü' }, ...facets.colors.map((item) => ({ value: item.name, label: `${item.name} (${item.count})` }))]"
      @update:model-value="$emit('update:color', $event)"
    />
    <FilterGroup
      title="Beden"
      :model-value="size"
      :options="[{ value: '', label: 'Tümü' }, ...facets.sizes.map((item) => ({ value: item.name, label: `${item.name} (${item.count})` }))]"
      @update:model-value="$emit('update:size', $event)"
    />
  </aside>
</template>

<style scoped>
.filters { padding: 12px; }
</style>
