<template>
  <div class="layout">
    <SiteHeader />
    <div class="container account">
      <aside class="card account__nav">
        <AccountNav />
      </aside>
      <section class="account__body">
        <slot />
      </section>
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.account { display: grid; gap: 16px; padding: 20px 0 32px; flex: 1; }
.account__nav { padding: 12px; }
@media (min-width: 768px) {
  .account { grid-template-columns: 200px 1fr; }
}
@media (min-width: 1100px) {
  .account { grid-template-columns: 240px 1fr; }
}
</style>
