<script setup lang="ts">
import type { Banner, Product } from '~/types/catalog'

const props = defineProps<{ banner: Banner | null; products: Product[]; brands?: Banner[] }>()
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
  <section v-if="banner && products.length" class="sponsored" :aria-label="banner.title">
    <div class="sponsored__head">
      <NuxtLink class="sponsored__all" :to="banner.href">
        <span>Tümü</span>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d="M15.4 9.879l-4.589-4.586A1 1 0 009.4 6.707l4.586 4.586a1 1 0 010 1.414L9.4 17.293a1 1 0 101.415 1.414l4.585-4.586a3 3 0 000-4.242z" fill="currentColor" />
        </svg>
      </NuxtLink>
    </div>
    <div
      class="sponsored__panel"
      :style="{ backgroundImage: `url(${banner.imageUrl})` }"
    >
      <div class="sponsored__stage">
        <button
          v-show="canPrev"
          class="sponsored__nav sponsored__nav--prev"
          type="button"
          aria-label="Önceki ürün"
          @click="scrollByDir(-1)"
        >
          <svg viewBox="0 0 10 18" width="10" height="18" aria-hidden="true">
            <path d="M8.838 1.723L1.56 9l7.278 7.277" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          </svg>
        </button>
        <div ref="scroller" class="sponsored__row" @scroll="updateNav">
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
          class="sponsored__nav sponsored__nav--next"
          type="button"
          aria-label="Sonraki ürün"
          @click="scrollByDir(1)"
        >
          <svg viewBox="0 0 10 18" width="10" height="18" aria-hidden="true">
            <path d="M1.162 1.723L8.44 9l-7.277 7.277" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          </svg>
        </button>
      </div>
    </div>
    <div v-if="brands?.length" class="sponsored__brands">
      <NuxtLink
        v-for="brand in brands"
        :key="brand.id"
        class="sponsored__brand"
        :to="brand.href"
        :aria-label="brand.title"
      >
        <img :src="brand.imageUrl" :alt="brand.title">
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.sponsored {
  width: min(100%, var(--pz-container));
  margin: 0 auto 32px;
}
.sponsored__head {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 54px;
  padding: 0 0 16px;
}
.sponsored__all {
  display: inline-flex;
  align-items: center;
  height: 38px;
  padding: 6px 15px 6px 10px;
  border-radius: 6px;
  background: #f2f4f6;
  color: #0731c3;
  font-size: 14px;
  font-weight: 600;
}
.sponsored__all span { margin-right: 4px; }
.sponsored__panel {
  min-height: 517px;
  padding: 20px 16px 16px 340px;
  border-radius: 6px 6px 0 0;
  background-size: cover;
  background-position: left center;
  background-repeat: no-repeat;
}
.sponsored__stage { position: relative; }
.sponsored__row {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 216px;
  gap: 20px;
  overflow-x: auto;
  scrollbar-width: none;
}
.sponsored__row::-webkit-scrollbar { display: none; }
.sponsored__nav {
  position: absolute;
  top: 42%;
  z-index: 2;
  width: 36px;
  height: 36px;
  border: 1px solid #f5f5f5;
  border-radius: 999px;
  background: #fff;
  color: #8e8f99;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.sponsored__nav--prev { left: -8px; }
.sponsored__nav--next { right: -7px; }
.sponsored__brands {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 12px;
  min-height: 96px;
  padding: 12px 16px;
  overflow-x: auto;
  background: #c0c0c0;
  border-radius: 0 0 6px 6px;
  scrollbar-width: none;
}
.sponsored__brands::-webkit-scrollbar { display: none; }
.sponsored__brand {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  height: 72px;
  min-width: 72px;
  padding: 0 8px;
}
.sponsored__brand img {
  max-height: 56px;
  max-width: 120px;
  object-fit: contain;
}
@media (max-width: 1100px) {
  .sponsored { padding-inline: 16px; }
  .sponsored__panel {
    padding: 16px;
    background-position: center;
  }
}
</style>
