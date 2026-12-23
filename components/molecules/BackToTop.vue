<script setup lang="ts">
const visible = ref(false)

function onScroll() {
  visible.value = (window.scrollY || document.documentElement.scrollTop || 0) > 480
}

function goTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <button v-show="visible" type="button" class="back-top" aria-label="Yukarı çık" @click="goTop">
    Yukarı çık
  </button>
</template>

<style scoped>
.back-top {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 30;
  border: 0;
  border-radius: 999px;
  background: #1d1e32;
  color: #fff;
  padding: 10px 14px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(29, 30, 50, 0.16);
}
</style>
