<template>
  <span class="skeleton" />
</template>

<style scoped>
.skeleton {
  display: block;
  height: 16px;
  border-radius: 6px;
  background: linear-gradient(90deg, #eceff5, #f7f8fb, #eceff5);
  background-size: 200% 100%;
  animation: shine 1.2s infinite;
}
@keyframes shine { to { background-position: -200% 0; } }
</style>
