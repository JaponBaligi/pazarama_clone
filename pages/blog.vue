<script setup lang="ts">
usePageSeo('Pazarama Blog | Pazarama', 'Pazarama blog yazıları')
</script>
<template>
  <div class="container card box">
    <h1>Pazarama Blog</h1>
    <p>Eğitim klonunda blog yazıları örnek içerik olarak gösterilir. Kampanyalar için Fırsatlar sayfasını kullanın.</p>
    <NuxtLink to="/firsatlar">Fırsatları gör</NuxtLink>
  </div>
</template>
<style scoped>
.box { padding: 20px; display: grid; gap: 8px; }
</style>
