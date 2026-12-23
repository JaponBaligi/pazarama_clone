<script setup lang="ts">
import type { Banner } from '~/types/catalog'

const props = defineProps<{ stores: Banner[] }>()
const scroller = ref<HTMLElement | null>(null)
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

function scrollByDir(dir: number) {
  const el = scroller.value
  if (!el) return
  el.scrollBy({ left: dir * Math.max(280, Math.floor(el.clientWidth * 0.85)), behavior: 'smooth' })
}

onMounted(() => {
  updateNav()
  window.addEventListener('resize', updateNav)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateNav)
})

watch(() => props.stores, async () => {
  await nextTick()
  updateNav()
})
</script>

<template>
  <section class="stores" aria-label="Popüler Mağazalar">
    <div class="stores__head">
      <h3 class="stores__title">Popüler Mağazalar</h3>
    </div>
    <div class="stores__stage">
      <button
        v-show="canPrev"
        class="stores__nav stores__nav--prev"
        type="button"
        aria-label="Önceki mağaza"
        @click="scrollByDir(-1)"
      >
        <svg viewBox="0 0 10 18" width="10" height="18" aria-hidden="true">
          <path d="M8.838 1.723L1.56 9l7.278 7.277" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        </svg>
      </button>
      <div ref="scroller" class="stores__row" @scroll="updateNav">
        <NuxtLink
          v-for="store in stores"
          :key="store.id"
          class="stores__card"
          :to="store.href"
          :aria-label="store.title"
        >
          <img :src="store.imageUrl" :alt="store.title" width="123" height="77">
        </NuxtLink>
      </div>
      <button
        v-show="canNext"
        class="stores__nav stores__nav--next"
        type="button"
        aria-label="Sonraki mağaza"
        @click="scrollByDir(1)"
      >
        <svg viewBox="0 0 10 18" width="10" height="18" aria-hidden="true">
          <path d="M1.162 1.723L8.44 9l-7.277 7.277" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        </svg>
      </button>
    </div>
  </section>
</template>

<style scoped>
.stores {
  width: min(100%, var(--pz-container));
  margin: 0 auto 40px;
}
.stores__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 55px;
  padding-bottom: 16px;
}
.stores__title {
  margin: 0;
  color: #000;
  font-size: 26px;
  font-weight: 700;
  line-height: 39px;
}
.stores__stage { position: relative; }
.stores__row {
  display: flex;
  gap: 14px;
  height: 80px;
  overflow-x: auto;
  scrollbar-width: none;
}
.stores__row::-webkit-scrollbar { display: none; }
.stores__card {
  flex: 0 0 126px;
  width: 126px;
  height: 80px;
  display: block;
  overflow: hidden;
  border: 2px solid #e4e4e8;
  border-radius: 6px;
  background: #fff;
}
.stores__card:hover { box-shadow: 0 4px 10px rgba(29, 30, 50, 0.08); }
.stores__card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.stores__nav {
  position: absolute;
  top: 50%;
  z-index: 2;
  width: 36px;
  height: 36px;
  margin-top: -18px;
  border: 1px solid #f5f5f5;
  border-radius: 999px;
  background: #fff;
  color: #8e8f99;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.stores__nav--prev { left: -8px; }
.stores__nav--next { right: -7px; }
@media (max-width: 1100px) {
  .stores { padding-inline: 16px; }
  .stores__title { font-size: 22px; }
}
</style>
