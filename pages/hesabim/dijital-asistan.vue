<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
usePageSeo('Dijital Asistan | Pazarama', 'Hesap dijital asistan')
</script>

<template>
  <div class="card box">
    <h1 class="page-title">Dijital Asistan</h1>
    <p class="muted">Sipariş, iade ve kupon soruları için sıkça sorulan sorular sayfasını kullanın.</p>
    <NuxtLink to="/sss">Sıkça sorulan sorular</NuxtLink>
  </div>
</template>

<style scoped>
.box { padding: 16px; display: grid; gap: 8px; }
</style>
