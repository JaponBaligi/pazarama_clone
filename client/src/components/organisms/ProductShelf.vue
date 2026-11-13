<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { RouterLink } from 'vue-router'
import ProductCard from '@/components/molecules/ProductCard.vue'
import { dealsHubChips } from '@/data/dealsPages'
import { useDragScroll } from '@/composables/useDragScroll'

const props = defineProps({
  title: { type: String, required: true },
  to: { type: String, default: null },
  items: { type: Array, default: () => [] },
  chips: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  /** Sponsored rail badge (live “[Reklam] Öne Çıkan Ürünler”) */
  reklam: { type: Boolean, default: false },
})

const scroller = ref(null)
const canPrev = ref(false)
const canNext = ref(false)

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

function scrollByDir(dir) {
  const el = scroller.value
  if (!el) return
  const step = Math.max(240, Math.floor(el.clientWidth * 0.85))
  el.scrollBy({ left: dir * step, behavior: 'smooth' })
}

useDragScroll(scroller, { onScroll: updateNav })

onMounted(() => {
  updateNav()
  window.addEventListener('resize', updateNav)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateNav)
})

watch(
  () => props.items,
  async () => {
    await nextTick()
    updateNav()
  }
)
</script>

<template>
  <section class="shelf">
    <div class="shelf__head">
      <div class="shelf__title-row">
        <span v-if="reklam" class="shelf__reklam">Reklam</span>
        <h2 class="shelf__title">{{ title }}</h2>
      </div>
      <RouterLink v-if="to" class="shelf__all" :to="to">
        Tümü
        <span aria-hidden="true">›</span>
      </RouterLink>
    </div>

    <div v-if="chips" class="shelf__chips">
      <RouterLink v-for="chip in dealsHubChips" :key="chip.to" class="shelf__chip" :to="chip.to">
        {{ chip.label }}
      </RouterLink>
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
      <div ref="scroller" class="shelf__track">
        <div v-if="loading && !items.length" class="shelf__empty">Ürünler yükleniyor…</div>
        <div v-else-if="!items.length" class="shelf__empty">Bu rafta ürün bulunamadı.</div>
        <ProductCard
          v-for="p in items"
          :key="p.id"
          class="shelf__card"
          :product="p"
          stamp="troy"
          cart-cta="hover"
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
.shelf {
  padding-block: 8px 16px;
}
.shelf__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  gap: 12px;
}
.shelf__title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.shelf__reklam {
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 700;
  color: var(--pz-text-muted);
  border: 1px solid var(--pz-border);
  border-radius: 4px;
  padding: 2px 6px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}
.shelf__title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--pz-text);
}
.shelf__all {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #f2f4f6;
  color: #0731c3;
  font-size: 14px;
  font-weight: 600;
  padding: 6px 12px 6px 14px;
  border-radius: var(--pz-radius);
  text-decoration: none;
  white-space: nowrap;
}
.shelf__all:hover {
  background: #e8eaee;
}
.shelf__chips {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  margin-bottom: 12px;
  scrollbar-width: none;
}
.shelf__chips::-webkit-scrollbar {
  display: none;
}
.shelf__chip {
  flex: 0 0 auto;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 0.85rem;
  color: var(--pz-text);
  text-decoration: none;
}
.shelf__chip:hover {
  background: var(--pz-navy);
  color: #fff;
  border-color: var(--pz-navy);
}
.shelf__stage {
  position: relative;
}
.shelf__track {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 2px 2px 6px;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  touch-action: pan-y;
}
.shelf__track::-webkit-scrollbar {
  display: none;
}
.shelf__track.is-dragging {
  cursor: grabbing;
  scroll-snap-type: none;
}
.shelf__track :deep(img) {
  -webkit-user-drag: none;
  user-select: none;
}
.shelf__card {
  flex: 0 0 230px;
  width: 230px;
  scroll-snap-align: start;
}
.shelf__nav {
  position: absolute;
  top: 42%;
  z-index: 2;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 999px;
  background: #fff;
  color: #6b6b76;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);
}
.shelf__nav--prev {
  left: -6px;
}
.shelf__nav--next {
  right: -6px;
}
.shelf__empty {
  padding: 28px 8px;
  color: var(--pz-text-muted);
  font-size: 14px;
}
@media (max-width: 700px) {
  .shelf__card {
    flex-basis: 180px;
    width: 180px;
  }
  .shelf__title {
    font-size: 18px;
  }
}
</style>
