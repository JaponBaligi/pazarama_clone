<script setup lang="ts">
import type { Product } from '~/types/catalog'

const props = defineProps<{ title: string; to: string; products: Product[] }>()
const cart = useCartStore()
const ui = useUiStore()
const favorites = useFavoritesStore()
const scroller = ref<HTMLElement | null>(null)
const canPrev = ref(false)
const canNext = ref(false)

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

function updateNav() {
  const el = scroller.value
  if (!el) {
    canPrev.value = false
    canNext.value = false
    return
  }
  canPrev.value = el.scrollLeft > 4
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

function scrollByDir(dir: number) {
  const el = scroller.value
  if (!el) return
  el.scrollBy({ left: dir * Math.max(240, Math.floor(el.clientWidth * 0.85)), behavior: 'smooth' })
}

onMounted(() => {
  updateNav()
  window.addEventListener('resize', updateNav)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateNav)
})

watch(() => props.products, async () => {
  await nextTick()
  updateNav()
})
</script>

<template>
  <section class="shelf">
    <div class="shelf__head">
      <h2>{{ title }}</h2>
      <NuxtLink :to="to">Tümü ›</NuxtLink>
    </div>
    <div class="shelf__stage">
      <button
        v-show="canPrev"
        class="shelf__nav shelf__nav--prev"
        type="button"
        aria-label="Önceki"
        @click="scrollByDir(-1)"
      >
        ‹
      </button>
      <div ref="scroller" class="shelf__row" @scroll="updateNav">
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
      <button
        v-show="canNext"
        class="shelf__nav shelf__nav--next"
        type="button"
        aria-label="Sonraki"
        @click="scrollByDir(1)"
      >
        ›
      </button>
    </div>
  </section>
</template>

<style scoped>
.shelf { margin-top: 28px; }
.shelf__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  gap: 12px;
}
.shelf__head h2 {
  margin: 0;
  font-size: 20px;
  color: #1d1e32;
}
.shelf__head a {
  display: inline-flex;
  align-items: center;
  background: #f2f4f6;
  color: #0731c3;
  font-size: 14px;
  font-weight: 600;
  padding: 6px 12px 6px 14px;
  border-radius: 6px;
}
.shelf__stage { position: relative; }
.shelf__row {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 230px;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: none;
}
.shelf__row::-webkit-scrollbar { display: none; }
.shelf__nav {
  position: absolute;
  top: 42%;
  z-index: 2;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 1px 6px rgba(29, 30, 50, 0.16);
  cursor: pointer;
}
.shelf__nav--prev { left: -8px; }
.shelf__nav--next { right: -8px; }
</style>
