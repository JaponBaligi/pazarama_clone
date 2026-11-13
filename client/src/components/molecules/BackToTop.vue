<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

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
  <button
    v-show="visible"
    type="button"
    class="back-top"
    aria-label="Yukarı Çık"
    @click="goTop"
  >
    <span class="back-top__arrow" aria-hidden="true">↑</span>
    Yukarı Çık
  </button>
</template>

<style scoped>
.back-top {
  position: fixed;
  right: 20px;
  bottom: 24px;
  z-index: 40;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 999px;
  border: 1px solid #e4e4ea;
  background: #fff;
  color: #555665;
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 4px 14px rgba(29, 30, 50, 0.12);
  cursor: pointer;
}
.back-top:hover {
  color: #1d1e32;
  border-color: #c8c8d4;
}
.back-top__arrow {
  font-size: 14px;
  line-height: 1;
}
</style>
