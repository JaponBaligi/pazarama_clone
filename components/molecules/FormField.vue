<script setup lang="ts">
defineProps<{ label: string; error?: string }>()
</script>

<template>
  <label class="field">
    <span>{{ label }}</span>
    <slot />
    <small v-if="error">{{ error }}</small>
  </label>
</template>

<style scoped>
.field { display: grid; gap: 6px; }
small { color: var(--pz-danger); }
</style>
