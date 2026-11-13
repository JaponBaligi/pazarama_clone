<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import AccountPageLayout from '@/components/organisms/AccountPageLayout.vue'
import { api } from '@/services/api'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const orders = ref([])
const loading = ref(true)

const STATUS_LABEL = {
  pending: 'Hazırlanıyor',
  confirmed: 'Onaylandı',
  shipped: 'Kargoda',
  delivered: 'Teslim edildi',
  cancelled: 'İptal',
}

function statusLabel(status) {
  return STATUS_LABEL[String(status || '').toLowerCase()] || status || 'Sipariş'
}

function formatDate(value) {
  if (!value) return ''
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return String(value)
  }
}

function deliveryLabel(type) {
  return type === 'store' ? 'Mağazadan teslim' : 'Adrese teslim'
}

onMounted(async () => {
  loading.value = true
  try {
    await auth.fetchMe()
    if (auth.isLoggedIn) orders.value = await api.get('/orders')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AccountPageLayout title="Siparişlerim">
    <p v-if="!auth.isLoggedIn" class="empty">
      <RouterLink to="/giris">Giriş yapın</RouterLink>
    </p>
    <p v-else-if="loading" class="empty">Siparişler yükleniyor…</p>
    <div v-else-if="!orders.length" class="empty">
      <p>Henüz siparişin yok.</p>
      <RouterLink to="/">Alışverişe başla</RouterLink>
    </div>
    <ul v-else class="orders">
      <li v-for="o in orders" :key="o.id" class="order-card">
        <div class="order-card__top">
          <div>
            <p class="order-card__no">{{ o.orderNumber }}</p>
            <p class="order-card__date">{{ formatDate(o.createdAt) }}</p>
          </div>
          <span class="order-card__status">{{ statusLabel(o.status) }}</span>
        </div>
        <div class="order-card__meta">
          <span>{{ deliveryLabel(o.deliveryType) }}</span>
          <strong>{{ o.totalLabel }}</strong>
        </div>
        <RouterLink class="order-card__cta" :to="`/siparis/${o.orderNumber}`">
          Sipariş detayı
        </RouterLink>
      </li>
    </ul>
  </AccountPageLayout>
</template>

<style scoped>
.orders {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}
.order-card {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 14px 16px;
  display: grid;
  gap: 10px;
}
.order-card__top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}
.order-card__no {
  margin: 0;
  font-weight: 800;
}
.order-card__date {
  margin: 2px 0 0;
  color: var(--pz-text-muted);
  font-size: 0.85rem;
}
.order-card__status {
  background: color-mix(in srgb, var(--pz-blue) 12%, #fff);
  color: var(--pz-blue);
  font-weight: 700;
  font-size: 0.8rem;
  padding: 4px 8px;
  border-radius: 999px;
}
.order-card__meta {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.order-card__cta {
  color: var(--pz-magenta);
  font-weight: 700;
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
</style>
