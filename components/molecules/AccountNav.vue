<template>
  <nav class="account-nav">
    <NuxtLink to="/hesabim">Profilim</NuxtLink>
    <NuxtLink to="/hesabim/siparislerim">Siparişlerim</NuxtLink>
    <NuxtLink to="/hesabim/adresler">Adreslerim</NuxtLink>
    <NuxtLink to="/hesabim/favoriler">Favorilerim</NuxtLink>
    <NuxtLink to="/hesabim/yorumlar">Yorumlarım</NuxtLink>
  </nav>
</template>

<style scoped>
.account-nav { display: grid; gap: 8px; }
.account-nav a { padding: 8px 10px; border-radius: 6px; }
.account-nav a.router-link-active { background: #e8eeff; color: var(--pz-blue); }
</style>
