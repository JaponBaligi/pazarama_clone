<script setup lang="ts">
defineProps<{
  visible: boolean
}>()
const emit = defineEmits<{
  choose: [value: 'accept' | 'reject' | 'manage']
}>()
</script>

<template>
  <div v-if="visible" class="cookie" role="dialog" aria-label="Çerez bildirimi">
    <div class="container cookie__inner">
      <p class="cookie__text">
        Deneyiminizi iyileştirmek için çerez kullanıyoruz.
        <NuxtLink to="/cerez-politikasi">Çerez Politikası</NuxtLink>
      </p>
      <div class="cookie__actions">
        <BaseButton variant="ghost" @click="emit('choose', 'manage')">Çerezleri Yönet</BaseButton>
        <BaseButton variant="ghost" @click="emit('choose', 'reject')">Reddet</BaseButton>
        <BaseButton @click="emit('choose', 'accept')">Kabul Et</BaseButton>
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
</style>
