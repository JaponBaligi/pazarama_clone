<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { api } from '@/services/api'

const props = defineProps({ orderNumber: String })
const order = ref(null)
const error = ref('')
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
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value))
  } catch {
    return String(value)
  }
}

onMounted(async () => {
  loading.value = true
  try {
    order.value = await api.get(`/orders/${props.orderNumber}`)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="container success">
    <div class="success__card">
      <p class="success__badge">Sipariş alındı</p>
      <h1>Teşekkürler!</h1>
      <p v-if="loading" class="success__muted">Sipariş bilgisi yükleniyor…</p>
      <p v-else-if="error" class="success__error">{{ error }}</p>
      <template v-else-if="order">
        <p class="success__lead">
          Siparişin hazırlanmaya başladı. Detayları hesabından takip edebilirsin.
        </p>
        <dl class="success__meta">
          <div>
            <dt>Sipariş no</dt>
            <dd>{{ order.orderNumber }}</dd>
          </div>
          <div v-if="order.createdAt">
            <dt>Tarih</dt>
            <dd>{{ formatDate(order.createdAt) }}</dd>
          </div>
          <div v-if="order.status">
            <dt>Durum</dt>
            <dd>{{ statusLabel(order.status) }}</dd>
          </div>
          <div>
            <dt>Toplam</dt>
            <dd class="success__total">{{ order.totalLabel }}</dd>
          </div>
        </dl>
      </template>
      <div class="success__actions">
        <RouterLink to="/hesabim/siparislerim">
          <BaseButton>Siparişlerim</BaseButton>
        </RouterLink>
        <RouterLink class="success__secondary" to="/">Alışverişe devam et</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.success {
  padding: 48px 0 64px;
  display: flex;
  justify-content: center;
}
.success__card {
  width: min(100%, 520px);
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 28px 24px;
  box-shadow: var(--pz-shadow);
  text-align: center;
}
.success__badge {
  display: inline-block;
  margin: 0 0 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background: #e8f5e9;
  color: var(--pz-success);
  font-weight: 700;
  font-size: 0.85rem;
}
.success__card h1 {
  margin: 0 0 10px;
}
.success__lead,
.success__muted {
  margin: 0 0 16px;
  color: var(--pz-text-muted);
}
.success__error {
  color: var(--pz-danger);
}
.success__meta {
  margin: 0 0 20px;
  text-align: left;
  display: grid;
  gap: 10px;
  background: #f6f7fb;
  border-radius: 8px;
  padding: 14px;
}
.success__meta div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.success__meta dt {
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.success__meta dd {
  margin: 0;
  font-weight: 600;
}
.success__total {
  color: var(--pz-magenta);
  font-weight: 800 !important;
}
.success__actions {
  display: grid;
  gap: 12px;
  justify-items: center;
}
.success__secondary {
  color: var(--pz-blue);
  font-size: 0.95rem;
}
</style>
