<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick, computed } from 'vue'
import { RouterLink } from 'vue-router'
import ProductCard from '@/components/molecules/ProductCard.vue'
import { useDragScroll } from '@/composables/useDragScroll'

const props = defineProps({
  tumuTo: { type: String, required: true },
  bannerImg: { type: String, required: true },
  items: { type: Array, default: () => [] },
  brands: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
})

const scroller = ref(null)
const brandsScroller = ref(null)
const canPrev = ref(false)
const canNext = ref(false)
const activeBrand = ref(-1)

const visibleItems = computed(() => props.items)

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
  const step = Math.max(220, Math.floor(el.clientWidth * 0.9))
  el.scrollBy({ left: dir * step, behavior: 'smooth' })
}

useDragScroll(scroller, { onScroll: updateNav })
useDragScroll(brandsScroller)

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
  <section class="dyn">
    <div class="dyn__top container">
      <RouterLink class="dyn__all" :to="tumuTo">
        Tümü
        <span aria-hidden="true">›</span>
      </RouterLink>
    </div>

    <div
      class="dyn__stage container"
      :style="{ backgroundImage: `url(${bannerImg})` }"
    >
      <div class="dyn__carousel">
        <button
          v-show="canPrev"
          class="dyn__nav dyn__nav--prev"
          type="button"
          aria-label="Önceki"
          @click="scrollByDir(-1)"
        >
          ‹
        </button>
        <div ref="scroller" class="dyn__track">
          <div v-if="loading && !visibleItems.length" class="dyn__empty">Yükleniyor…</div>
          <ProductCard
            v-for="p in visibleItems"
            :key="p.id"
            class="dyn__card"
            :product="p"
            stamp="troy"
          />
        </div>
        <button
          v-show="canNext"
          class="dyn__nav dyn__nav--next"
          type="button"
          aria-label="Sonraki"
          @click="scrollByDir(1)"
        >
          ›
        </button>
      </div>
    </div>

    <div v-if="brands.length" ref="brandsScroller" class="dyn__brands container">
      <RouterLink
        v-for="(b, i) in brands"
        :key="b.alt"
        class="dyn__brand"
        :class="{ 'dyn__brand--active': activeBrand === i }"
        :to="b.to"
        :aria-label="b.alt"
        @click="activeBrand = i"
      >
        <img :src="b.img" :alt="b.alt" loading="lazy" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.dyn {
  padding-block: 8px 24px;
}
.dyn__top {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 8px;
}
.dyn__all {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #f2f4f6;
  color: #0731c3;
  font-size: 14px;
  font-weight: 600;
  padding: 6px 12px 6px 14px;
  border-radius: 6px;
  text-decoration: none;
}
.dyn__stage {
  position: relative;
  height: 517px;
  padding: 20px 16px 16px 340px;
  border-radius: 6px 6px 0 0;
  background-color: #1a2744;
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: cover;
  overflow: hidden;
}
.dyn__carousel {
  position: relative;
  height: 100%;
  min-width: 0;
}
.dyn__track {
  display: flex;
  align-items: stretch;
  gap: 10px;
  height: 100%;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 0 2px;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  touch-action: pan-y;
}
.dyn__track::-webkit-scrollbar {
  display: none;
}
.dyn__track.is-dragging {
  cursor: grabbing;
  scroll-snap-type: none;
}
.dyn__track :deep(img) {
  -webkit-user-drag: none;
  user-select: none;
}
.dyn__card {
  flex: 0 0 216px;
  width: 216px;
  max-height: 471px;
  scroll-snap-align: start;
}
.dyn__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 999px;
  background: #fff;
  color: #9ca3af;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);
}
.dyn__nav--prev {
  left: -4px;
}
.dyn__nav--next {
  right: -4px;
}
.dyn__brands {
  display: flex;
  gap: 12px;
  align-items: center;
  min-height: 96px;
  padding: 8px 24px;
  overflow-x: auto;
  background: #c0c0c0;
  border-radius: 0 0 6px 6px;
  cursor: grab;
  user-select: none;
  scrollbar-width: none;
  touch-action: pan-y;
}
.dyn__brands::-webkit-scrollbar {
  display: none;
}
.dyn__brands.is-dragging {
  cursor: grabbing;
}
.dyn__brand {
  flex: 0 0 126px;
  width: 126px;
  height: 80px;
  border: 2px solid #e4e4e8;
  border-radius: 6px;
  overflow: hidden;
  background: #fff;
  display: grid;
  place-items: center;
  transition: box-shadow 0.15s ease, border-color 0.15s ease;
}
.dyn__brand:hover {
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
}
.dyn__brand--active {
  border-color: #4a4a53;
}
.dyn__brand img {
  max-width: 90%;
  max-height: 90%;
  object-fit: contain;
}
.dyn__empty {
  padding: 40px 8px;
  color: #fff;
}
@media (max-width: 900px) {
  .dyn__stage {
    height: auto;
    min-height: 420px;
    padding-left: 16px;
    background-position: center top;
    background-size: cover;
  }
  .dyn__card {
    flex-basis: 180px;
    width: 180px;
  }
  .card {
    min-height: 420px;
  }
}
</style>
