<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import BaseButton from '@/components/atoms/BaseButton.vue'
import AccountPageLayout from '@/components/organisms/AccountPageLayout.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
onMounted(() => auth.fetchMe())

const displayName = computed(() => {
  if (!auth.user) return ''
  return `${auth.user.firstName || ''} ${auth.user.lastName || ''}`.trim()
})

const tiles = [
  { to: '/hesabim/siparislerim', title: 'Siparişlerim', desc: 'Sipariş durumu ve geçmiş' },
  { to: '/hesabim/adresler', title: 'Adreslerim', desc: 'Teslimat adresleri' },
  { to: '/hesabim/favorilerim', title: 'Favorilerim', desc: 'Kaydettiğin ürünler' },
]
</script>

<template>
  <AccountPageLayout title="Hesap özeti">
    <template v-if="auth.isLoggedIn">
      <div class="account__welcome">
        <div>
          <p class="account__hello">Merhaba, {{ displayName || 'üye' }}</p>
          <p class="account__meta">{{ auth.user.email }}</p>
          <p v-if="auth.user.phone" class="account__meta">{{ auth.user.phone }}</p>
        </div>
        <BaseButton variant="ghost" @click="auth.logout()">Çıkış Yap</BaseButton>
      </div>

      <div class="account__tiles">
        <RouterLink v-for="t in tiles" :key="t.to" class="account__tile" :to="t.to">
          <strong>{{ t.title }}</strong>
          <span>{{ t.desc }}</span>
        </RouterLink>
      </div>
    </template>
    <p v-else class="account__empty">
      Hesabını görmek için <RouterLink to="/giris">giriş yap</RouterLink>.
    </p>
  </AccountPageLayout>
</template>

<style scoped>
.account__welcome {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: flex-start;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 16px;
  margin-bottom: 16px;
}
.account__hello {
  margin: 0 0 4px;
  font-size: 1.15rem;
  font-weight: 800;
}
.account__meta {
  margin: 0;
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.account__tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.account__tile {
  display: grid;
  gap: 4px;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 16px;
  color: inherit;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.account__tile:hover {
  border-color: var(--pz-magenta);
  box-shadow: var(--pz-shadow);
}
.account__tile span {
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.account__empty {
  color: var(--pz-text-muted);
}
@media (max-width: 800px) {
  .account__tiles {
    grid-template-columns: 1fr;
  }
  .account__welcome {
    flex-direction: column;
  }
}
</style>
