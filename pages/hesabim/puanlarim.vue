<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
usePageSeo('Puanlarım | Pazarama', 'Pazarama Puan bakiyesi')
</script>

<template>
  <div class="card box">
    <h1 class="page-title">Puanlarım</h1>
    <p class="muted">Aktarılabilir banka puanı bu eğitim klonunda tutulmaz.</p>
    <p class="points-balance">0,00 TL</p>
  </div>
</template>

<style scoped>
.box { padding: 16px; }
.points-balance {
  margin: 12px 0 0;
  font-size: 28px;
  font-weight: 700;
  color: var(--pz-navy);
}
</style>
