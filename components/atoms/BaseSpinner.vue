<template>
  <span class="spinner" role="status" aria-label="Yükleniyor" />
</template>

<style scoped>
.spinner {
  width: 22px;
  height: 22px;
  border: 2px solid var(--pz-border);
  border-top-color: var(--pz-blue);
  border-radius: 50%;
  display: inline-block;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
