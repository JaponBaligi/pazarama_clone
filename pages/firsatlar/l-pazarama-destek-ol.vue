<script setup lang="ts">
usePageSeo('Pazarama Destek Ol | Pazarama', 'Pazarama destek ve bağış bilgilendirme sayfası')
</script>

<template>
  <div class="container support">
    <Breadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Fırsatlar', to: '/firsatlar' }, { label: 'Destek Ol' }]" />
    <h1>Pazarama Destek Ol</h1>
    <p>Dayanışma kampanyalarına katkı bilgisi. Eğitim klonunda bağış veya ödeme alınmaz.</p>
    <div class="support__grid">
      <article>
        <h2>Seçili kampanyalar</h2>
        <p>Destek Ol alanı, dönemsel yardım kampanyalarını listeler.</p>
      </article>
      <article>
        <h2>Şeffaf süreç</h2>
        <p>Canlı sitedeki bağış akışı bu klonda yalnızca bilgilendirme olarak durur.</p>
      </article>
    </div>
    <NuxtLink to="/firsatlar">Fırsatlara dön</NuxtLink>
  </div>
</template>

<style scoped>
.support { padding: 16px 0 48px; }
.support h1 { margin: 12px 0; font-size: 28px; color: #1d1e32; }
.support > p { color: #555665; max-width: 680px; }
.support__grid {
  display: grid;
  gap: 16px;
  margin: 24px 0;
}
.support__grid article {
  padding: 18px;
  border: 1px solid var(--pz-border);
  border-radius: 8px;
}
.support__grid h2 { margin: 0 0 8px; font-size: 18px; }
.support a { color: #0731c3; font-weight: 700; }
@media (min-width: 800px) {
  .support__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
