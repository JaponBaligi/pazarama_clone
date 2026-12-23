<script setup lang="ts">
import type { AnimationItem } from 'lottie-web'

const host = ref<HTMLElement | null>(null)
let anim: AnimationItem | null = null

onMounted(async () => {
  if (!host.value) return
  const lottie = (await import('lottie-web')).default
  anim = lottie.loadAnimation({
    container: host.value,
    renderer: 'canvas',
    loop: true,
    autoplay: true,
    path: '/lottie/points-banner.json',
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid meet',
    },
  })
})

onUnmounted(() => {
  anim?.destroy()
  anim = null
})
</script>

<template>
  <span ref="host" class="points-lottie" aria-hidden="true" />
</template>

<style scoped>
.points-lottie {
  display: block;
  width: 100px;
  height: 34px;
  transform: scale(1.15);
}
.points-lottie :deep(canvas) {
  display: block;
  width: 100px;
  height: 34px;
}
</style>
