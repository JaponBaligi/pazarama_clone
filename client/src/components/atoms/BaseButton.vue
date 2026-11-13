<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  type: { type: String, default: 'button' },
  disabled: Boolean,
})
</script>

<template>
  <button class="btn" :class="`btn--${variant}`" :type="type" :disabled="disabled">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  border: 0;
  border-radius: 6px;
  padding: 10px 16px;
  cursor: pointer;
  font-weight: 600;
}
.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.btn--primary {
  background: var(--pz-magenta);
  color: #fff;
}
.btn--primary:hover:not(:disabled) {
  filter: brightness(0.92);
}
.btn--ghost {
  background: transparent;
  color: var(--pz-purple);
  border: 1px solid var(--pz-border);
}
.btn--danger {
  background: var(--pz-danger);
  color: #fff;
}
</style>
