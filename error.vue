<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
useSeoMeta({
  title: () => (props.error.statusCode === 404 ? 'Sayfa bulunamadı | Pazar Clone' : 'Hata | Pazar Clone'),
  description: 'İstenen sayfa yüklenemedi.',
})
</script>

<template>
  <div class="container error-page">
    <h1>{{ error.statusCode === 404 ? 'Sayfa bulunamadı' : 'Bir hata oluştu' }}</h1>
    <p class="muted">{{ error.message }}</p>
    <BaseButton @click="clearError({ redirect: '/' })">Ana sayfaya dön</BaseButton>
  </div>
</template>

<style scoped>
.error-page { padding: 48px 0; display: grid; gap: 12px; }
</style>
