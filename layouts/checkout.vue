<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="checkout-layout">
    <header class="container checkout-layout__head">
      <NuxtLink to="/">Pazar Clone</NuxtLink>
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
.checkout-layout { min-height: 100vh; padding-bottom: 32px; }
.checkout-layout__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-block: 16px;
}
ol { display: flex; gap: 12px; padding: 0; list-style: none; color: var(--pz-text-muted); }
li.active { color: var(--pz-blue); font-weight: 700; }
</style>
