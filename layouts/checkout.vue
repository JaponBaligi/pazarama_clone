<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="checkout-layout">
    <header class="container checkout-layout__head">
      <NuxtLink to="/" aria-label="Pazarama ana sayfa">
        <img src="/images/logo.svg" alt="Pazarama" width="190" height="29" />
      </NuxtLink>
      <ol>
        <li :class="{ active: ui.checkoutStep === 1 }">Adres</li>
        <li :class="{ active: ui.checkoutStep === 2 }">Kargo</li>
        <li :class="{ active: ui.checkoutStep === 3 }">Ödeme</li>
      </ol>
    </header>
    <main class="container">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.checkout-layout { min-height: 100vh; padding-bottom: 32px; background: #f7f7f9; }
.checkout-layout__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-block: 16px;
}
.checkout-layout__head a {
  display: block;
}
.checkout-layout__head img {
  display: block;
  width: 190px;
  height: 29px;
}
ol { display: flex; gap: 12px; padding: 0; list-style: none; color: var(--pz-text-muted); }
li.active { color: var(--pz-blue); font-weight: 700; }
</style>
