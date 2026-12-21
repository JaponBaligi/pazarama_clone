<script setup lang="ts">
import type { Product } from '~/types/catalog'
const ui = useUiStore()
const cart = useCartStore()
const product = ref<Product | null>(null)
const loading = ref(false)

watch(() => ui.quickViewProductId, async (id) => {
  product.value = null
  if (!id) return
  loading.value = true
  try {
    product.value = await useApi().get<Product>(`/api/products/${id}`)
  } finally {
    loading.value = false
  }
})

async function add() {
  if (!product.value?.variants[0]) return
  await cart.add(product.value, product.value.variants[0], 1)
  ui.toast('Ürün sepete eklendi.', 'success')
  ui.quickViewProductId = null
}
</script>

<template>
  <div v-if="ui.quickViewProductId" class="overlay" @click.self="ui.quickViewProductId = null">
    <div class="card modal">
      <BaseSpinner v-if="loading" />
      <template v-else-if="product">
        <img :src="product.imageUrl" :alt="product.name">
        <h2>{{ product.name }}</h2>
        <ProductPrice :kurus="product.priceKurus" :compare-at="product.compareAtKurus" />
        <BaseButton @click="add">Sepete ekle</BaseButton>
        <NuxtLink :to="`/urun/${product.slug}`" @click="ui.quickViewProductId = null">Ürüne git</NuxtLink>
      </template>
    </div>
  </div>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,.35); z-index: 50; display: grid; place-items: center; }
.modal { width: min(100% - 24px, 480px); padding: 16px; display: grid; gap: 10px; }
</style>
