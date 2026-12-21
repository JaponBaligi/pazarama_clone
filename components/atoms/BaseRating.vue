<script setup lang="ts">
defineProps<{ value: number }>()
</script>

<template>
  <span class="rating">{{ value.toFixed(1) }} / 5</span>
</template>

<style scoped>
.rating { color: #b45309; font-size: 0.85rem; }
</style>
