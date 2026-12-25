<script setup lang="ts">
withDefaults(defineProps<{ size?: 'sm' | 'lg' }>(), { size: 'lg' })
</script>

<template>
  <span class="mark" :class="`mark--${size}`" aria-hidden="true">
    <svg viewBox="0 0 24 24">
      <path d="M17.2 9l-4.4-6.5c-.2-.3-.5-.4-.8-.4-.3 0-.6.2-.8.4L6.8 9H2c-.5 0-1 .4-1 1v.3l2.5 9.2c.2.9 1 1.5 1.9 1.5h13c.9 0 1.7-.6 1.9-1.5l2.5-9.2V10c0-.5-.5-1-1-1h-4.6zM9 9l3-4.4L15 9H9zm3 7.9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2c0 1.2-.9 2.1-2 2 0 .1 0 .1 0 0z" />
    </svg>
  </span>
</template>

<style scoped>
.mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 4px solid #c6c6cb;
  border-radius: 9999px;
  color: #c6c6cb;
  box-sizing: content-box;
}
.mark svg { display: block; fill: currentColor; }
.mark--sm {
  width: 42px;
  height: 42px;
  padding: 24px;
}
.mark--sm svg { width: 42px; height: 42px; }
.mark--lg {
  width: 120px;
  height: 120px;
}
.mark--lg svg { width: 54px; height: 54px; }
</style>
