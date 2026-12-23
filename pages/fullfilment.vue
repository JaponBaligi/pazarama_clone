<script setup lang="ts">
usePageSeo('Pazarama Fulfillment | Pazarama', 'Pazarama fulfillment e-ticaret lojistiği')
</script>

<template>
  <div class="fulfill">
    <section class="fulfill__hero">
      <div class="container">
        <p>Pazarama Fulfillment</p>
        <h1>E-ticaret lojistiği</h1>
        <p>Depolama, paketleme ve kargo süreçleri tek merkezden yönetilir. Eğitim klonunda gerçek depo operasyonu yoktur.</p>
      </div>
    </section>
    <section class="container fulfill__stats">
      <article><strong>99,9%</strong><span>Hatasız stok yönetimi</span></article>
      <article><strong>10.000 m²</strong><span>Depo kapasitesi</span></article>
      <article><strong>7/24</strong><span>Operasyon desteği</span></article>
    </section>
    <section class="container fulfill__grid">
      <article>
        <h2>Depo yönetimi</h2>
        <p>Büyüyen stok için depo alanı ve maliyet yükünü azaltır.</p>
      </article>
      <article>
        <h2>Paketleme</h2>
        <p>Siparişler standart paketleme ve etiketleme ile hazırlanır.</p>
      </article>
      <article>
        <h2>Kargo süreçleri</h2>
        <p>Kargo anlaşması ve teslimat takibi fulfillment ağına bağlanır.</p>
      </article>
      <article>
        <h2>İade yönetimi</h2>
        <p>İade kabul, kontrol ve yeniden stok adımları izlenir.</p>
      </article>
    </section>
    <section class="container fulfill__flow">
      <h2>Operasyon nasıl işler?</h2>
      <ol>
        <li>Stok kabulü</li>
        <li>Depolama</li>
        <li>Paketleme</li>
        <li>Kargo</li>
        <li>Teslimat</li>
      </ol>
      <NuxtLink to="/satis-yapin">Satıcı olarak başlayın</NuxtLink>
    </section>
  </div>
</template>

<style scoped>
.fulfill { padding-bottom: 48px; }
.fulfill__hero {
  background: #0731c3;
  color: #fff;
  padding: 48px 0;
}
.fulfill__hero p:first-child {
  margin: 0 0 8px;
  font-weight: 700;
}
.fulfill__hero h1 { margin: 0 0 12px; font-size: 32px; }
.fulfill__hero p:last-child { margin: 0; max-width: 640px; }
.fulfill__stats,
.fulfill__grid {
  display: grid;
  gap: 16px;
  margin-top: 24px;
}
.fulfill__stats article,
.fulfill__grid article {
  padding: 18px;
  border: 1px solid var(--pz-border);
  border-radius: 8px;
  background: #fff;
}
.fulfill__stats strong { display: block; font-size: 24px; color: #0731c3; }
.fulfill__grid h2 { margin: 0 0 8px; font-size: 18px; }
.fulfill__grid p { margin: 0; color: #555665; }
.fulfill__flow { margin-top: 32px; }
.fulfill__flow ol { padding-left: 18px; }
.fulfill__flow a { color: #0731c3; font-weight: 700; }
@media (min-width: 800px) {
  .fulfill__stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .fulfill__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
