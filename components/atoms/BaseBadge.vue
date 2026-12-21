<script setup lang="ts">
defineProps<{ text: string }>()
</script>

<template>
  <span class="badge">{{ text }}</span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  padding: 2px 8px;
  border-radius: 999px;
  background: #e8eeff;
  color: var(--pz-blue);
  font-size: 0.75rem;
}
</style>
