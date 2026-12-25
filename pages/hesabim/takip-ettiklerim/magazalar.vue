<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
usePageSeo('Takip Ettiğim Mağazalar | Pazarama', 'Takip edilen mağazalar')
</script>

<template>
  <div>
    <h1 class="page-title">Takip Ettiğim Mağazalar</h1>
    <EmptyState title="Takip edilen mağaza yok" text="Mağaza takibi bu eğitim klonunda tutulmaz." />
  </div>
</template>
