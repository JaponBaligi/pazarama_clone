<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="toasts">
    <ToastItem v-for="toast in ui.toasts" :key="toast.id" :toast="toast" />
  </div>
</template>

<style scoped>
.toasts { position: fixed; right: 16px; bottom: 16px; display: grid; gap: 8px; z-index: 60; }
</style>
