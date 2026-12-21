<script setup lang="ts">
defineProps<{ rating: number; count: number }>()
</script>

<template>
  <p class="rating-line">
    <BaseRating :value="rating" />
    <span class="muted">({{ count }} değerlendirme)</span>
  </p>
</template>

<style scoped>
.rating-line { display: flex; gap: 8px; margin: 0; }
</style>
