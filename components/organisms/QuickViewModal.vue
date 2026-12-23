<script setup lang="ts">
import type { Product } from '~/types/catalog'
const ui = useUiStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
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

function close() {
  ui.quickViewProductId = null
}

async function add() {
  if (!product.value?.variants[0]) return
  await cart.add(product.value, product.value.variants[0], 1)
  ui.toast('Ürün sepete eklendi.', 'success')
  ui.quickViewProductId = null
  ui.miniCartOpen = true
}
</script>

<template>
  <div v-if="ui.quickViewProductId" class="overlay" @click.self="close">
    <div class="modal" role="dialog" aria-modal="true" aria-label="Hızlı bakış">
      <button class="modal__close" type="button" aria-label="Kapat" @click="close">×</button>
      <BaseSpinner v-if="loading" />
      <template v-else-if="product">
        <div class="modal__media">
          <img :src="product.imageUrl" :alt="product.name">
        </div>
        <div class="modal__body">
          <p v-if="product.brand" class="modal__brand">{{ product.brand.name }}</p>
          <h2>{{ product.name }}</h2>
          <p class="modal__rating">{{ product.rating.toFixed(1) }} / 5 · {{ product.reviewCount }} değerlendirme</p>
          <ProductPrice :kurus="product.priceKurus" :compare-at="product.compareAtKurus" />
          <p class="modal__desc">{{ product.description }}</p>
          <p v-if="product.seller" class="modal__seller">Satıcı: {{ product.seller.name }}</p>
          <div class="modal__actions">
            <button class="modal__cart" type="button" @click="add">Sepete Ekle</button>
            <button class="modal__wish" type="button" @click="favorites.toggle(product)">
              {{ favorites.has(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle' }}
            </button>
            <NuxtLink class="modal__go" :to="`/urun/${product.slug}`" @click="close">Ürüne git</NuxtLink>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 16px;
}
.modal {
  position: relative;
  width: min(100%, 860px);
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  display: grid;
  gap: 20px;
}
.modal__close {
  position: absolute;
  top: 10px;
  right: 12px;
  border: 0;
  background: transparent;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  color: #8e8f99;
}
.modal__media {
  min-height: 240px;
  display: grid;
  place-items: center;
  background: #fafafa;
  border-radius: 6px;
}
.modal__media img {
  max-height: 320px;
  object-fit: contain;
}
.modal__brand {
  margin: 0;
  color: #0137f3;
  font-weight: 700;
  font-size: 13px;
}
.modal h2 {
  margin: 6px 0 8px;
  font-size: 20px;
  color: #1d1e32;
}
.modal__rating,
.modal__desc,
.modal__seller {
  margin: 0 0 8px;
  color: #555665;
  font-size: 13px;
}
.modal__actions {
  display: grid;
  gap: 8px;
  margin-top: 12px;
}
.modal__cart {
  height: 48px;
  border: 0;
  border-radius: 6px;
  background: #ff008b;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}
.modal__wish,
.modal__go {
  height: 40px;
  display: grid;
  place-items: center;
  border: 1px solid var(--pz-border);
  border-radius: 6px;
  background: #fff;
  color: #1d1e32;
  font-weight: 600;
  cursor: pointer;
}
@media (min-width: 800px) {
  .modal { grid-template-columns: 1fr 1fr; align-items: start; }
}
</style>
