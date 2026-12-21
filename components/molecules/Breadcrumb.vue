<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav class="crumb" aria-label="Sayfa konumu">
    <template v-for="(item, index) in items" :key="item.label">
      <BaseLink v-if="item.to" :to="item.to">{{ item.label }}</BaseLink>
      <span v-else>{{ item.label }}</span>
      <span v-if="index < items.length - 1">/</span>
    </template>
  </nav>
</template>

<style scoped>
.crumb { display: flex; gap: 8px; flex-wrap: wrap; color: var(--pz-text-muted); font-size: 0.9rem; }
</style>
