<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
usePageSeo('Kayıtlı Kartlarım | Pazarama', 'Kayıtlı ödeme kartları')
</script>

<template>
  <div>
    <h1 class="page-title">Kayıtlı Kartlarım</h1>
    <EmptyState title="Kart yok" text="Kayıtlı kart bu eğitim klonunda tutulmaz." />
  </div>
</template>
