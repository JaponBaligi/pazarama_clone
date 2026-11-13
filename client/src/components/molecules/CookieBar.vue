<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const KEY = 'pz_cookie_consent'
const visible = ref(false)

onMounted(() => {
  try {
    if (!localStorage.getItem(KEY)) visible.value = true
  } catch {
    visible.value = true
  }
})

function choose(value) {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    /* ignore */
  }
  visible.value = false
}
</script>

<template>
  <div v-if="visible" class="cookie" role="dialog" aria-label="Çerez bildirimi">
    <div class="container cookie__inner">
      <p class="cookie__text">
        Deneyiminizi iyileştirmek için çerez kullanıyoruz.
        <RouterLink to="/sayfa/cerez-politikasi">Çerez Politikası</RouterLink>
      </p>
      <div class="cookie__actions">
        <button type="button" class="cookie__btn cookie__btn--ghost" @click="choose('manage')">
          Çerezleri Yönet
        </button>
        <button type="button" class="cookie__btn cookie__btn--ghost" @click="choose('reject')">
          Reddet
        </button>
        <button type="button" class="cookie__btn cookie__btn--primary" @click="choose('accept')">
          Kabul Et
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cookie {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 80;
  background: #fff;
  border-top: 1px solid #e4e4e8;
  box-shadow: 0 -4px 24px rgba(29, 30, 50, 0.12);
  padding: 16px 0;
}
.cookie__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.cookie__text {
  margin: 0;
  flex: 1 1 280px;
  font-size: 13px;
  line-height: 1.45;
  color: #1d1e32;
  font-weight: 600;
}
.cookie__text a {
  color: #0137f3;
  text-decoration: underline;
}
.cookie__actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.cookie__btn {
  height: 40px;
  padding: 0 14px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.cookie__btn--ghost {
  border: 0.8px solid #e4e4e8;
  background: #fff;
  color: #1d1e32;
}
.cookie__btn--primary {
  border: 0;
  background: #0137f3;
  color: #fff;
}
</style>
