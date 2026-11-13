<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { homePopularStores } from '@/data/homeTail'
import { useDragScroll } from '@/composables/useDragScroll'

const stores = homePopularStores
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
  el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.7), behavior: 'smooth' })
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
  () => stores.length,
  async () => {
    await nextTick()
    updateNav()
  }
)
</script>

<template>
  <section class="stores">
    <div class="stores__head">
      <h2 class="stores__title">Popüler Mağazalar</h2>
    </div>
    <div class="stores__stage">
      <button
        v-show="canPrev"
        type="button"
        class="stores__nav stores__nav--prev"
        aria-label="Önceki"
        @click="scrollByDir(-1)"
      >
        ‹
      </button>
      <div ref="scroller" class="stores__track">
        <RouterLink
          v-for="s in stores"
          :key="s.href + s.name"
          class="stores__card"
          :to="s.href"
        >
          <img :src="s.img" :alt="s.name" loading="lazy" />
        </RouterLink>
      </div>
      <button
        v-show="canNext"
        type="button"
        class="stores__nav stores__nav--next"
        aria-label="Sonraki"
        @click="scrollByDir(1)"
      >
        ›
      </button>
    </div>
  </section>
</template>

<style scoped>
.stores {
  padding: 8px 0 20px;
}
.stores__head {
  margin-bottom: 12px;
}
.stores__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--pz-navy);
}
.stores__stage {
  position: relative;
}
.stores__track {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 4px;
  scrollbar-width: none;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  touch-action: pan-y;
}
.stores__track::-webkit-scrollbar {
  display: none;
}
.stores__track.is-dragging {
  cursor: grabbing;
  scroll-snap-type: none;
}
.stores__track :deep(img) {
  -webkit-user-drag: none;
  user-select: none;
}
.stores__card {
  flex: 0 0 168px;
  height: 100px;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  scroll-snap-align: start;
}
.stores__card img {
  max-width: 88%;
  max-height: 72%;
  object-fit: contain;
}
.stores__nav {
  position: absolute;
  top: 50%;
  z-index: 2;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--pz-border);
  background: #fff;
  box-shadow: var(--pz-shadow);
  cursor: pointer;
  font-size: 1.2rem;
  line-height: 1;
}
.stores__nav--prev {
  left: -6px;
}
.stores__nav--next {
  right: -6px;
}
</style>
