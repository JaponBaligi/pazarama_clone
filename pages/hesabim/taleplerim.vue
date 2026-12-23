<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
usePageSeo('Satıcı Sorularım ve Taleplerim | Pazarama', 'Satıcı soruları ve talepler')
</script>

<template>
  <div>
    <h1 class="page-title">Satıcı Sorularım & Taleplerim</h1>
    <EmptyState title="Talep yok" text="Satıcıya soru veya iade talebi bu eğitim klonunda tutulmaz." />
  </div>
</template>
