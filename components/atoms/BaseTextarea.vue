<script setup lang="ts">
defineProps<{ modelValue: string; placeholder?: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <textarea
    class="area"
    :value="modelValue"
    :placeholder="placeholder"
    @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>

<style scoped>
.area {
  width: 100%;
  min-height: 96px;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 10px 12px;
}
</style>
