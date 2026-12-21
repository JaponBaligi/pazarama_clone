<script setup lang="ts">
import type { Product } from '~/types/catalog'
defineProps<{ products: Product[] }>()
const ui = useUiStore()
const favorites = useFavoritesStore()
</script>

<template>
  <div class="grid">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      @preview="ui.quickViewProductId = product.id"
      @favorite="favorites.toggle(product)"
    />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1100px) {
  .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
</style>
