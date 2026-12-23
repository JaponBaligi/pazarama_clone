<script setup lang="ts">
import type { Banner } from '~/types/catalog'

defineProps<{
  heroBanners: Banner[]
  sideBanners: Banner[]
  sidePromos: Banner[]
}>()

const heroCarousel = ref<{ advance: () => void } | null>(null)
const sideCarousel = ref<{ advance: () => void } | null>(null)

onMounted(() => {
  const timer = window.setInterval(() => {
    heroCarousel.value?.advance()
    sideCarousel.value?.advance()
  }, 5000)
  onUnmounted(() => window.clearInterval(timer))
})
</script>

<template>
  <section class="container hero-row">
    <HeroCarousel ref="heroCarousel" :banners="heroBanners" />
    <aside class="side">
      <div class="side-tiles">
        <NuxtLink
          v-for="promo in sidePromos.slice(0, 2)"
          :key="promo.id"
          class="side-tiles__item"
          :to="promo.href"
        >
          <img :src="promo.imageUrl" :alt="promo.title" width="192" height="49">
        </NuxtLink>
      </div>
      <NuxtLink
        v-for="promo in sidePromos.slice(2, 4)"
        :key="promo.id"
        class="side__bank"
        :to="promo.href"
      >
        <img :src="promo.imageUrl" :alt="promo.title" width="403" height="44">
      </NuxtLink>
      <SideCarousel ref="sideCarousel" :banners="sideBanners" />
    </aside>
  </section>
</template>

<style scoped>
.hero-row {
  display: grid;
  grid-template-columns: minmax(0, var(--pz-hero-w)) var(--pz-side-w);
  gap: 18px;
  align-items: stretch;
}
.side {
  display: flex;
  flex-direction: column;
  height: var(--pz-hero-block);
}
.side-tiles {
  display: flex;
  height: 49px;
}
.side-tiles__item {
  display: block;
  width: 192px;
  height: 49px;
  overflow: hidden;
  border-radius: 6px;
}
.side-tiles__item:first-child { margin-right: 18px; }
.side__bank {
  display: block;
  height: 44px;
  margin-top: 12px;
  overflow: hidden;
  border-radius: 6px;
}
.side-tiles__item img,
.side__bank img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: fill;
  border-radius: 6px;
}
@media (max-width: 1100px) {
  .hero-row { grid-template-columns: 1fr; }
  .side { height: auto; }
  .side-tiles__item { width: calc(50% - 9px); }
}
</style>
