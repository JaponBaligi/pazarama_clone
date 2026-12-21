<script setup lang="ts">
defineProps<{ title: string; text: string }>()
</script>

<template>
  <div class="empty card">
    <h2>{{ title }}</h2>
    <p class="muted">{{ text }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty { padding: 24px; text-align: center; }
</style>
