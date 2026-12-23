<script setup lang="ts">
usePageSeo('Pazarama Plus | Pazarama', 'Pazarama Plus üyelik avantajları')
</script>

<template>
  <div class="plus">
    <section class="plus__hero">
      <div class="container">
        <p class="plus__eyebrow">YENİ</p>
        <h1>Pazarama Plus</h1>
        <p>Kargo, kupon ve seçili ürünlerde ek avantajlar. Eğitim klonunda üyelik satın alınmaz; avantajlar vitrin olarak gösterilir.</p>
        <NuxtLink class="plus__cta" to="/firsatlar">Plus fırsatlarını gör</NuxtLink>
      </div>
    </section>
    <section class="container plus__grid">
      <article>
        <h2>Ücretsiz kargo</h2>
        <p>Plus üyelerine seçili siparişlerde kargo avantajı.</p>
      </article>
      <article>
        <h2>Özel kuponlar</h2>
        <p>Plus’a özel dönemsel kupon ve kampanyalar.</p>
      </article>
      <article>
        <h2>Erken erişim</h2>
        <p>Süper fırsatlara ve seçili kampanyalara öncelikli bakış.</p>
      </article>
    </section>
  </div>
</template>

<style scoped>
.plus { padding-bottom: 48px; }
.plus__hero {
  background: linear-gradient(90deg, #1d1e32, #0731c3);
  color: #fff;
  padding: 48px 0;
}
.plus__eyebrow {
  display: inline-block;
  margin: 0 0 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: #ff008b;
  font-size: 11px;
  font-weight: 800;
}
.plus h1 { margin: 0 0 12px; font-size: 32px; }
.plus__hero p { max-width: 560px; margin: 0 0 20px; }
.plus__cta {
  display: inline-flex;
  align-items: center;
  height: 44px;
  padding: 0 18px;
  border-radius: 6px;
  background: #ff008b;
  color: #fff;
  font-weight: 700;
}
.plus__grid {
  display: grid;
  gap: 16px;
  margin-top: 28px;
}
.plus__grid article {
  padding: 20px;
  border: 1px solid var(--pz-border);
  border-radius: 8px;
  background: #fff;
}
.plus__grid h2 { margin: 0 0 8px; font-size: 18px; }
.plus__grid p { margin: 0; color: #555665; }
@media (min-width: 800px) {
  .plus__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>
