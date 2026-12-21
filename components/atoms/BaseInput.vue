<script setup lang="ts">
defineProps<{
  modelValue: string
  type?: string
  placeholder?: string
  autocomplete?: string
}>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <input
    class="input"
    :type="type || 'text'"
    :value="modelValue"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  >
</template>

<style scoped>
.input {
  width: 100%;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 10px 12px;
  background: #fff;
}
</style>
