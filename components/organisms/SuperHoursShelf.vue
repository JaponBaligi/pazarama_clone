<script setup lang="ts">
import type { Product } from '~/types/catalog'

const props = defineProps<{ products: Product[] }>()
const cart = useCartStore()
const ui = useUiStore()
const favorites = useFavoritesStore()
const scroller = ref<HTMLElement | null>(null)
const canPrev = ref(false)
const canNext = ref(false)
const hours = ref('00')
const minutes = ref('00')
const seconds = ref('00')
let timer: ReturnType<typeof setInterval> | null = null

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

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function tick() {
  const now = new Date()
  const end = new Date(now)
  end.setHours(24, 0, 0, 0)
  const total = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000))
  hours.value = pad(Math.floor(total / 3600))
  minutes.value = pad(Math.floor((total % 3600) / 60))
  seconds.value = pad(total % 60)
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
  tick()
  timer = setInterval(tick, 1000)
  updateNav()
  window.addEventListener('resize', updateNav)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
  window.removeEventListener('resize', updateNav)
})

watch(() => props.products, async () => {
  await nextTick()
  updateNav()
})
</script>

<template>
  <section class="hours" aria-label="Süper Saatler">
    <div class="hours__panel">
      <div class="hours__head">
        <div class="hours__lead">
          <h3 class="hours__title">Süper Saatler 🕙</h3>
          <div class="hours__count" aria-live="polite">
            <div class="hours__unit">
              <span class="hours__num">{{ hours }} :</span>
              <span class="hours__label">Saat</span>
            </div>
            <div class="hours__unit">
              <span class="hours__num">{{ minutes }} :</span>
              <span class="hours__label">Dk.</span>
            </div>
            <div class="hours__unit hours__unit--last">
              <span class="hours__num">{{ seconds }}</span>
              <span class="hours__label">Sn.</span>
            </div>
          </div>
        </div>
        <NuxtLink class="hours__all" to="/arama?deal=1">
          <span>Tümü</span>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M15.4 9.879l-4.589-4.586A1 1 0 009.4 6.707l4.586 4.586a1 1 0 010 1.414L9.4 17.293a1 1 0 101.415 1.414l4.585-4.586a3 3 0 000-4.242z" fill="currentColor" />
          </svg>
        </NuxtLink>
      </div>
      <div class="hours__stage">
        <button
          v-show="canPrev"
          class="hours__nav hours__nav--prev"
          type="button"
          aria-label="Önceki"
          @click="scrollByDir(-1)"
        >
          ‹
        </button>
        <div ref="scroller" class="hours__row" @scroll="updateNav">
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
          class="hours__nav hours__nav--next"
          type="button"
          aria-label="Sonraki"
          @click="scrollByDir(1)"
        >
          <svg viewBox="0 0 10 18" width="10" height="18" aria-hidden="true">
            <path d="M1.162 1.723L8.44 9l-7.277 7.277" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hours {
  width: min(100%, var(--pz-container));
  margin: 40px auto 0;
  padding-bottom: 32px;
}
.hours__panel {
  background: #b4090c;
  border-radius: 6px;
  padding: 0 25px 22px;
}
.hours__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
  padding: 24px 0 16px;
}
.hours__lead {
  display: flex;
  align-items: center;
  min-width: 0;
  flex: 1;
}
.hours__title {
  margin: 0;
  color: #fff;
  font-size: 26px;
  font-weight: 700;
  line-height: 39px;
  white-space: nowrap;
}
.hours__count {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  margin-left: 24px;
  padding: 0 10px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.5);
}
.hours__unit {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 0 2px;
  color: #fff;
}
.hours__unit--last { margin-right: 0; }
.hours__num {
  height: 20px;
  font-size: 16px;
  font-weight: 800;
  line-height: 20px;
}
.hours__label {
  font-size: 10px;
  font-weight: 400;
  line-height: 15px;
}
.hours__all {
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
.hours__all span { margin-right: 4px; }
.hours__stage { position: relative; margin: -10px -10px 0; }
.hours__row {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 230px;
  gap: 20px;
  overflow-x: auto;
  padding: 10px;
  scrollbar-width: none;
}
.hours__row::-webkit-scrollbar { display: none; }
.hours__nav {
  position: absolute;
  top: 198px;
  z-index: 2;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 999px;
  background: #fff;
  color: #8e8f99;
  box-shadow: 0 1px 6px rgba(29, 30, 50, 0.16);
  cursor: pointer;
  display: grid;
  place-items: center;
}
.hours__nav--prev { left: -8px; }
.hours__nav--next { right: -7px; }
@media (max-width: 1100px) {
  .hours { padding-inline: 16px; }
  .hours__panel { padding-inline: 16px; }
  .hours__title { font-size: 22px; }
}
</style>
