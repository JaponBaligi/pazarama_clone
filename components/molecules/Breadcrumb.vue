<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav class="crumb" aria-label="Sayfa konumu">
    <template v-for="(item, index) in items" :key="item.label">
      <BaseLink v-if="item.to" :to="item.to">{{ item.label }}</BaseLink>
      <span v-else>{{ item.label }}</span>
      <span v-if="index < items.length - 1">›</span>
    </template>
  </nav>
</template>

<style scoped>
.crumb { display: flex; gap: 8px; flex-wrap: wrap; color: #8e8f99; font-size: 12px; }
.crumb a { color: #8e8f99; }
.crumb span:last-child { color: #1d1e32; }
</style>
