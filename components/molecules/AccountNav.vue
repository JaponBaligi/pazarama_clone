<template>
  <nav class="account-nav">
    <NuxtLink to="/hesabim">Profilim</NuxtLink>
    <NuxtLink to="/hesabim/siparislerim">Siparişlerim</NuxtLink>
    <NuxtLink to="/hesabim/adresler">Adreslerim</NuxtLink>
    <NuxtLink to="/hesabim/favoriler">Favorilerim</NuxtLink>
    <NuxtLink to="/hesabim/yorumlar">Yorumlarım</NuxtLink>
    <NuxtLink to="/hesabim/puanlarim">Puanlarım</NuxtLink>
    <NuxtLink to="/hesabim/kuponlarim">Kuponlarım</NuxtLink>
    <NuxtLink to="/hesabim/taleplerim">Taleplerim</NuxtLink>
    <NuxtLink to="/hesabim/dijital-asistan">Dijital Asistan</NuxtLink>
  </nav>
</template>

<style scoped>
.account-nav { display: grid; gap: 2px; }
.account-nav a {
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 14px;
  color: #1d1e32;
}
.account-nav a:hover { background: #f5f6f8; }
.account-nav a.router-link-active { background: #eef2ff; color: #0731c3; font-weight: 700; }
</style>
