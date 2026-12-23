<script setup lang="ts">
usePageSeo('Satış Yapın | Pazarama', 'Pazarama satıcı başvuru bilgisi')
</script>

<template>
  <div class="container seller-page">
    <Breadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Satış Yapın' }]" />
    <h1>Pazarama’da satış yapın</h1>
    <p>Mağazanızı açın, ürünlerinizi listeleyin ve siparişlerinizi yönetin. Bu sayfa eğitim klonundaki satıcı başvuru vitrinidir; gerçek başvuru alınmaz.</p>
    <div class="seller-page__grid">
      <article>
        <h2>Hızlı mağaza açılışı</h2>
        <p>Satıcı paneli üzerinden ürün ve stok bilgisi yönetilir.</p>
      </article>
      <article>
        <h2>Sipariş ve kargo</h2>
        <p>Sipariş, kargo ve iade adımları satıcı operasyonuna bağlanır.</p>
      </article>
      <article>
        <h2>Fulfillment seçeneği</h2>
        <p>Depolama ve paketleme için Pazarama Fulfillment kullanılabilir.</p>
      </article>
    </div>
    <NuxtLink class="seller-page__cta" to="/fullfilment">Fulfillment detayları</NuxtLink>
  </div>
</template>

<style scoped>
.seller-page { padding: 16px 0 48px; }
.seller-page h1 { margin: 12px 0; font-size: 28px; color: #1d1e32; }
.seller-page > p { max-width: 720px; color: #555665; }
.seller-page__grid {
  display: grid;
  gap: 16px;
  margin: 24px 0;
}
.seller-page__grid article {
  padding: 18px;
  border: 1px solid var(--pz-border);
  border-radius: 8px;
}
.seller-page__grid h2 { margin: 0 0 8px; font-size: 18px; }
.seller-page__grid p { margin: 0; color: #555665; }
.seller-page__cta {
  display: inline-flex;
  height: 44px;
  align-items: center;
  padding: 0 16px;
  border-radius: 6px;
  background: #0731c3;
  color: #fff;
  font-weight: 700;
}
@media (min-width: 800px) {
  .seller-page__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>
