<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div>
        <strong>Pazar Clone</strong>
        <p class="muted">Eğitim amaçlı e-ticaret ön yüzü. Gerçek satış yapılmaz.</p>
      </div>
      <div>
        <NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink>
        <NuxtLink to="/sss">SSS</NuxtLink>
        <NuxtLink to="/iletisim">İletişim</NuxtLink>
      </div>
      <div>
        <NuxtLink to="/gizlilik">Gizlilik</NuxtLink>
        <NuxtLink to="/iade">İade</NuxtLink>
        <NuxtLink to="/kullanim-kosullari">Kullanım koşulları</NuxtLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { margin-top: 40px; background: #fff; border-top: 1px solid var(--pz-border); padding: 24px 0; }
.footer__grid { display: grid; gap: 16px; }
.footer a { display: block; margin-top: 6px; }
@media (min-width: 800px) {
  .footer__grid { grid-template-columns: 2fr 1fr 1fr; }
}
</style>
