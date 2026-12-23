<script setup lang="ts">
import type { Banner } from '~/types/catalog'

const props = defineProps<{ banners: Banner[] }>()
const index = ref(0)
const current = computed(() => props.banners[index.value])

function goTo(nextIndex: number) {
  if (!props.banners.length) return
  index.value = (nextIndex + props.banners.length) % props.banners.length
}

function next() {
  goTo(index.value + 1)
}

function prev() {
  goTo(index.value - 1)
}

watch(() => props.banners.length, (length) => {
  if (index.value >= length) index.value = 0
})

defineExpose({ advance: next })
</script>

<template>
  <section v-if="current" class="side-carousel" aria-roledescription="carousel">
    <div
      class="side-carousel__track"
      :style="{ transform: `translateX(-${index * 100}%)` }"
    >
      <NuxtLink
        v-for="(banner, slideIndex) in banners"
        :key="banner.id"
        class="side-carousel__slide"
        :to="banner.href"
        :aria-label="banner.title"
      >
        <img
          :src="banner.imageUrl"
          :alt="banner.title"
          width="406"
          height="312"
          :loading="slideIndex === 0 ? 'eager' : 'lazy'"
        >
      </NuxtLink>
    </div>
    <button class="side-carousel__nav side-carousel__nav--prev" type="button" aria-label="Önceki yan kampanya" @click="prev">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 18" fill="none" aria-hidden="true">
        <path d="M9.217 1.723L1.94 9l7.277 7.277" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
    <button class="side-carousel__nav side-carousel__nav--next" type="button" aria-label="Sonraki yan kampanya" @click="next">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 18" fill="none" aria-hidden="true">
        <path d="M1.162 1.723L8.44 9l-7.277 7.277" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
  </section>
</template>

<style scoped>
.side-carousel {
  position: relative;
  width: 100%;
  height: var(--pz-side-h);
  margin-top: 16px;
  overflow: hidden;
}
.side-carousel__track {
  display: flex;
  height: 100%;
  transition: transform 400ms ease;
}
.side-carousel__slide {
  flex: 0 0 100%;
  display: block;
  height: 100%;
  cursor: pointer;
}
.side-carousel__slide img {
  display: block;
  width: 100%;
  height: 312px;
  border-radius: 6px;
  object-fit: fill;
}
.side-carousel__nav {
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
.side-carousel__nav svg {
  width: 16px;
  height: 16px;
}
.side-carousel__nav--prev { left: 10px; }
.side-carousel__nav--next { right: 10px; }
@media (max-width: 1100px) {
  .side-carousel { height: auto; aspect-ratio: 406 / 312; }
  .side-carousel__slide img { height: auto; aspect-ratio: 406 / 312; }
}
</style>
