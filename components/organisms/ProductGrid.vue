<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ products: Product[] }>()
const cart = useCartStore()
const ui = useUiStore()
const favorites = useFavoritesStore()

async function add(product: Product) {
  const variant = product.variants[0]
  if (!variant) return
  await cart.add(product, variant, 1)
  ui.toast('Ürün sepete eklendi.', 'success')
  ui.miniCartOpen = true
}

function preview(product: Product) {
  ui.quickViewProductId = product.id
}
</script>

<template>
  <div class="grid">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      :favorited="favorites.has(product.id)"
      @add="add(product)"
      @preview="preview(product)"
      @favorite="favorites.toggle(product)"
    />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--pz-grid-gap);
}
@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1100px) {
  .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
</style>
