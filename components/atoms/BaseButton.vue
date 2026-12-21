<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'button' | 'submit'
  variant?: 'primary' | 'ghost' | 'danger'
  disabled?: boolean
}>(), {
  type: 'button',
  variant: 'primary',
  disabled: false,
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
  border-radius: var(--pz-radius);
  padding: 10px 14px;
  cursor: pointer;
  background: var(--pz-blue);
  color: #fff;
}
.btn--ghost {
  background: #fff;
  color: var(--pz-navy);
  border: 1px solid var(--pz-border);
}
.btn--danger { background: var(--pz-danger); }
.btn:disabled { opacity: 0.55; cursor: not-allowed; }
</style>
