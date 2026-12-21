<script setup lang="ts">
import type { Banner } from '~/types/catalog'
const props = defineProps<{ banners: Banner[] }>()
const index = ref(0)
const current = computed(() => props.banners[index.value])

function next() {
  if (!props.banners.length) return
  index.value = (index.value + 1) % props.banners.length
}
function prev() {
  if (!props.banners.length) return
  index.value = (index.value - 1 + props.banners.length) % props.banners.length
}

onMounted(() => {
  const timer = setInterval(next, 5000)
  onUnmounted(() => clearInterval(timer))
})
</script>

<template>
  <section v-if="current" class="hero card">
    <img :src="current.imageUrl" :alt="current.title">
    <div class="hero__copy">
      <h1>{{ current.title }}</h1>
      <p>{{ current.subtitle }}</p>
      <NuxtLink :to="current.href">İncele</NuxtLink>
    </div>
    <div class="hero__nav">
      <BaseButton variant="ghost" @click="prev">Önceki</BaseButton>
      <BaseButton variant="ghost" @click="next">Sonraki</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.hero { overflow: hidden; position: relative; }
.hero img { width: 100%; height: 280px; object-fit: cover; }
.hero__copy { position: absolute; left: 20px; right: 20px; bottom: 64px; max-width: 420px; color: #1a1a1a; background: rgba(255,255,255,.86); padding: 12px 14px; border-radius: 8px; }
.hero__nav { position: absolute; right: 12px; bottom: 12px; display: flex; gap: 8px; }
@media (min-width: 768px) {
  .hero__copy { right: auto; bottom: 20px; }
}
</style>
