<script setup lang="ts">
import type { Facets } from '~/types/catalog'
defineProps<{
  title?: string
  total?: number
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
  <aside class="filters">
    <div class="filters__head">
      <strong>{{ title || 'Filtreler' }}</strong>
      <span v-if="total != null">{{ total.toLocaleString('tr-TR') }} ürün</span>
    </div>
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
    <PriceFilter :min-price="minPrice" :max-price="maxPrice" @apply="$emit('price', $event)" />
  </aside>
</template>

<style scoped>
.filters {
  padding: 12px 14px 16px;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 6px;
}
.filters__head {
  display: grid;
  gap: 2px;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eee;
}
.filters__head strong { font-size: 16px; color: #1d1e32; }
.filters__head span { font-size: 12px; color: #8e8f99; }
</style>
