<script setup lang="ts">
defineProps<{ page: number; totalPages: number }>()
defineEmits<{ change: [page: number] }>()
</script>

<template>
  <div class="pager">
    <BaseButton variant="ghost" :disabled="page <= 1" @click="$emit('change', page - 1)">Önceki</BaseButton>
    <span>Sayfa {{ page }} / {{ totalPages }}</span>
    <BaseButton variant="ghost" :disabled="page >= totalPages" @click="$emit('change', page + 1)">Sonraki</BaseButton>
  </div>
</template>

<style scoped>
.pager { display: flex; gap: 12px; align-items: center; justify-content: center; margin-top: 16px; }
</style>
