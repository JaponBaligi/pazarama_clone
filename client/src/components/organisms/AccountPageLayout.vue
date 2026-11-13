<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

defineProps({
  title: { type: String, required: true },
})

const route = useRoute()

const nav = [
  { to: '/hesabim', label: 'Hesap özeti', exact: true },
  { to: '/hesabim/siparislerim', label: 'Siparişlerim' },
  { to: '/hesabim/adresler', label: 'Adreslerim' },
  { to: '/hesabim/favorilerim', label: 'Favorilerim' },
]

function isActive(item) {
  if (item.exact) return route.path === item.to
  return route.path === item.to || route.path.startsWith(`${item.to}/`)
}

const activeLabel = computed(() => nav.find((n) => isActive(n))?.label || '')
</script>

<template>
  <div class="container account-shell">
    <aside class="account-shell__nav" aria-label="Hesabım menüsü">
      <p class="account-shell__nav-title">Hesabım</p>
      <nav>
        <RouterLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="account-shell__link"
          :class="{ 'account-shell__link--active': isActive(item) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>
    <section class="account-shell__main">
      <header class="account-shell__head">
        <p class="account-shell__crumb">Hesabım / {{ activeLabel || title }}</p>
        <h1>{{ title }}</h1>
      </header>
      <slot />
    </section>
  </div>
</template>

<style scoped>
.account-shell {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 24px;
  padding: 28px 0 48px;
  align-items: start;
}
.account-shell__nav {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 14px 12px;
  position: sticky;
  top: 12px;
}
.account-shell__nav-title {
  margin: 0 8px 10px;
  font-weight: 800;
  font-size: 0.95rem;
}
.account-shell__nav nav {
  display: grid;
  gap: 4px;
}
.account-shell__link {
  display: block;
  padding: 9px 10px;
  border-radius: 6px;
  color: var(--pz-text);
  font-size: 0.95rem;
  transition: background 0.2s ease;
}
.account-shell__link:hover {
  background: #f6f7fb;
}
.account-shell__link--active {
  background: color-mix(in srgb, var(--pz-magenta) 12%, #fff);
  color: var(--pz-magenta);
  font-weight: 700;
}
.account-shell__head {
  margin-bottom: 16px;
}
.account-shell__crumb {
  margin: 0 0 4px;
  color: var(--pz-text-muted);
  font-size: 0.85rem;
}
.account-shell__head h1 {
  margin: 0;
  font-size: 1.5rem;
}
@media (max-width: 800px) {
  .account-shell {
    grid-template-columns: 1fr;
  }
  .account-shell__nav {
    position: static;
  }
  .account-shell__nav nav {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
}
</style>
