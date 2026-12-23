<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
usePageSeo('Kuponlarım | Pazarama', 'Pazarama kuponları')
</script>

<template>
  <div class="card box">
    <h1 class="page-title">Kuponlarım</h1>
    <p class="muted">Kuponlar bu eğitim klonunda tutulmaz.</p>
  </div>
</template>

<style scoped>
.box { padding: 16px; }
</style>
