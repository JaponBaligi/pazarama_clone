<script setup lang="ts">
const props = defineProps<{ modelValue: number; max?: number }>()
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

function change(delta: number) {
  const next = Math.min(props.max || 99, Math.max(1, props.modelValue + delta))
  emit('update:modelValue', next)
}
</script>

<template>
  <div class="qty">
    <BaseButton variant="ghost" @click="change(-1)">-</BaseButton>
    <span>{{ modelValue }}</span>
    <BaseButton variant="ghost" @click="change(1)">+</BaseButton>
  </div>
</template>

<style scoped>
.qty { display: inline-flex; gap: 8px; align-items: center; }
</style>
