<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import AccountPageLayout from '@/components/organisms/AccountPageLayout.vue'
import { api } from '@/services/api'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const addresses = ref([])
const loading = ref(true)

onMounted(async () => {
  loading.value = true
  try {
    await auth.fetchMe()
    if (auth.isLoggedIn) addresses.value = await api.get('/account/addresses')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AccountPageLayout title="Adreslerim">
    <p v-if="!auth.isLoggedIn" class="empty">
      <RouterLink to="/giris">Giriş yapın</RouterLink>
    </p>
    <p v-else-if="loading" class="empty">Adresler yükleniyor…</p>
    <template v-else>
      <div v-if="!addresses.length" class="empty">
        <p>Kayıtlı adresin yok.</p>
        <RouterLink to="/odeme">Ödeme sırasında adres ekle</RouterLink>
      </div>
      <ul v-else class="addresses">
        <li v-for="a in addresses" :key="a.id" class="address-card">
          <div class="address-card__top">
            <strong>{{ a.title || 'Adres' }}</strong>
            <span v-if="a.isDefault" class="address-card__badge">Varsayılan</span>
          </div>
          <p class="address-card__name">{{ a.fullName }}</p>
          <p v-if="a.phone" class="address-card__line">{{ a.phone }}</p>
          <p class="address-card__line">
            {{ a.line1 }}
            <template v-if="a.district || a.city">
              — {{ [a.district, a.city].filter(Boolean).join('/') }}
            </template>
          </p>
        </li>
      </ul>
      <p class="addresses__hint">
        Yeni adres için checkout’ta teslimat formunu kullan:
        <RouterLink to="/odeme">Ödemeye git</RouterLink>
      </p>
    </template>
  </AccountPageLayout>
</template>

<style scoped>
.addresses {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.address-card {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 14px 16px;
  display: grid;
  gap: 4px;
}
.address-card__top {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  align-items: center;
  margin-bottom: 4px;
}
.address-card__badge {
  background: #e8f5e9;
  color: var(--pz-success);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
}
.address-card__name {
  margin: 0;
  font-weight: 600;
}
.address-card__line {
  margin: 0;
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.addresses__hint {
  margin: 14px 0 0;
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.empty {
  color: var(--pz-text-muted);
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 24px;
  text-align: center;
}
.empty p {
  margin: 0 0 8px;
}
@media (max-width: 700px) {
  .addresses {
    grid-template-columns: 1fr;
  }
}
</style>
