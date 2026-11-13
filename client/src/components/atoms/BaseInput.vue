<script setup>
defineProps({
  modelValue: { type: [String, Number], default: '' },
  type: { type: String, default: 'text' },
  placeholder: String,
  id: String,
})
defineEmits(['update:modelValue'])
</script>

<template>
  <input
    class="input"
    :id="id"
    :type="type"
    :placeholder="placeholder"
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
  />
</template>

<style scoped>
.input {
  width: 100%;
  border: 1px solid var(--pz-border);
  border-radius: 6px;
  padding: 10px 12px;
  background: #fff;
}
.input:focus {
  outline: 2px solid color-mix(in srgb, var(--pz-purple) 35%, transparent);
  border-color: var(--pz-purple);
}
</style>
