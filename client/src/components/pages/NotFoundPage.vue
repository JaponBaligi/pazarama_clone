<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="container not-found">
    <div class="not-found__card">
      <p class="not-found__code">404</p>
      <h1>Sayfa bulunamadı</h1>
      <p class="not-found__text">
        Aradığın sayfa taşınmış veya hiç var olmamış olabilir.
      </p>
      <div class="not-found__actions">
        <RouterLink class="not-found__primary" to="/">Ana sayfaya dön</RouterLink>
        <RouterLink to="/firsatlar">Fırsatlara göz at</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  padding: 48px 0 64px;
  display: flex;
  justify-content: center;
}
.not-found__card {
  width: min(100%, 480px);
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 32px 24px;
  text-align: center;
  box-shadow: var(--pz-shadow);
}
.not-found__code {
  margin: 0;
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--pz-magenta);
  line-height: 1;
}
.not-found__card h1 {
  margin: 8px 0 10px;
  font-size: 1.4rem;
}
.not-found__text {
  margin: 0 0 18px;
  color: var(--pz-text-muted);
}
.not-found__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  align-items: center;
}
.not-found__primary {
  background: var(--pz-magenta);
  color: #fff;
  font-weight: 700;
  padding: 10px 16px;
  border-radius: 6px;
}
</style>
