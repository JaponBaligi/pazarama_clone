<script setup lang="ts">
import type { Banner, BannerGroup } from '~/types/catalog'

const props = defineProps<{ banners: Banner[] }>()

const tabs: { id: BannerGroup; label: string }[] = [
  { id: 'avantajli', label: 'Avantajlı Alışveriş' },
  { id: 'ev-yasam', label: 'Ev Yaşam Köşesi' },
  { id: 'anne-bebek', label: 'Anne Bebek Fırsatları' },
  { id: 'elektronik', label: 'Elektronik Dünyası' },
  { id: 'moda', label: 'Modanın Yıldızları' },
  { id: 'banka', label: 'Banka Kampanyaları' },
]

const activeGroup = ref<BannerGroup>('avantajli')
const index = ref(0)
const sliding = ref(true)

const visibleTabs = computed(() => tabs.filter((tab) => props.banners.some((item) => (item.group || 'avantajli') === tab.id)))
const slides = computed(() => props.banners.filter((item) => (item.group || 'avantajli') === activeGroup.value))
const current = computed(() => slides.value[index.value])

function goTo(nextIndex: number) {
  if (!slides.value.length) return
  sliding.value = true
  index.value = (nextIndex + slides.value.length) % slides.value.length
}

function next() {
  goTo(index.value + 1)
}

function prev() {
  goTo(index.value - 1)
}

function selectGroup(group: BannerGroup) {
  if (group === activeGroup.value) return
  sliding.value = false
  activeGroup.value = group
  index.value = 0
  nextTick(() => {
    sliding.value = true
  })
}

watch(slides, (list) => {
  if (index.value >= list.length) index.value = 0
})

defineExpose({ advance: next })
</script>

<template>
  <section v-if="current" class="hero" aria-roledescription="carousel">
    <div class="hero__tabs" role="tablist" aria-label="Kampanya grupları">
      <button
        v-for="tab in visibleTabs"
        :key="tab.id"
        class="hero__tab"
        :class="{ 'hero__tab--active': tab.id === activeGroup }"
        type="button"
        role="tab"
        :aria-selected="tab.id === activeGroup"
        @click="selectGroup(tab.id)"
      >
        {{ tab.label }}
      </button>
    </div>
    <div class="hero__stage">
      <div
        class="hero__track"
        :style="{ transform: `translateX(-${index * 100}%)`, transitionDuration: sliding ? '400ms' : '0ms' }"
      >
        <NuxtLink
          v-for="(banner, slideIndex) in slides"
          :key="banner.id"
          class="hero__slide"
          :to="banner.href"
          :aria-label="banner.title"
        >
          <img
            :src="banner.imageUrl"
            :alt="banner.title"
            width="822"
            height="435"
            :loading="slideIndex === 0 ? 'eager' : 'lazy'"
          >
        </NuxtLink>
      </div>
      <button class="hero__nav hero__nav--prev" type="button" aria-label="Önceki" @click="prev">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 18" fill="none" aria-hidden="true">
          <path d="M9.217 1.723L1.94 9l7.277 7.277" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <button class="hero__nav hero__nav--next" type="button" aria-label="Sonraki" @click="next">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 18" fill="none" aria-hidden="true">
          <path d="M1.162 1.723L8.44 9l-7.277 7.277" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <div class="hero__counter">
        <span>{{ index + 1 }} / {{ slides.length }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  width: 100%;
}
.hero__tabs {
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
  height: 48px;
  margin-bottom: 8px;
  overflow-x: auto;
  scrollbar-width: none;
}
.hero__tabs::-webkit-scrollbar { display: none; }
.hero__tab {
  flex: 0 0 auto;
  cursor: pointer;
  border: 0;
  border-radius: 9999px;
  padding: 10px;
  font-size: 11px;
  font-weight: 600;
  line-height: 16.5px;
  color: #000;
  background: #f1f1f2;
  white-space: nowrap;
}
.hero__tab--active {
  background: #0731c3;
  color: #fff;
}
.hero__stage {
  position: relative;
  width: 100%;
  height: var(--pz-hero-h);
  overflow: hidden;
}
.hero__track {
  display: flex;
  height: 100%;
  transition-property: transform;
  transition-timing-function: ease;
}
.hero__slide {
  flex: 0 0 100%;
  display: flex;
  justify-content: flex-end;
  height: 100%;
  cursor: pointer;
}
.hero__slide img {
  display: block;
  width: 100%;
  height: 435px;
  border-radius: 6px;
  object-fit: fill;
}
@media (max-width: 1100px) {
  .hero__tabs { justify-content: flex-start; }
  .hero__stage { height: auto; aspect-ratio: 806 / 435; }
  .hero__slide img { height: auto; aspect-ratio: 806 / 435; }
}
.hero__nav {
  position: absolute;
  top: 50%;
  z-index: 20;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  margin-top: -18px;
  padding: 0;
  border: 1px solid #f5f5f5;
  border-radius: 100px;
  background: #fff;
  color: #8e8f99;
  opacity: 0.6;
  box-shadow: rgba(0, 0, 0, 0.16) 0 3px 3px 0;
  cursor: pointer;
}
.hero__nav svg {
  width: 16px;
  height: 16px;
}
.hero__nav--prev { left: 24px; }
.hero__nav--next { right: 24px; }
.hero__counter {
  position: absolute;
  z-index: 40;
  bottom: 40px;
  left: 28px;
}
.hero__counter span {
  display: inline-block;
  padding: 4px;
  border-radius: 4px;
  background: rgb(0 0 0 / 60%);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.35;
}
</style>
