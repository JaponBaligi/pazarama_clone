<script setup lang="ts">
import type { ToastMessage } from '~/types/commerce'
defineProps<{ toast: ToastMessage }>()
</script>

<template>
  <div class="toast" :class="`toast--${toast.tone}`">{{ toast.text }}</div>
</template>

<style scoped>
.toast {
  padding: 10px 12px;
  border-radius: var(--pz-radius);
  background: #111827;
  color: #fff;
}
.toast--success { background: var(--pz-success); }
.toast--error { background: var(--pz-danger); }
</style>
