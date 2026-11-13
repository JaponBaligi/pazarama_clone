<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseInput from '@/components/atoms/BaseInput.vue'
import { api } from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const FREE_SHIP_THRESHOLD = 150000
const SHIPPING_FEE = 4990

const router = useRouter()
const auth = useAuthStore()
const cart = useCartStore()
const error = ref('')
const submitting = ref(false)
const form = reactive({
  fullName: '',
  phone: '',
  city: 'İstanbul',
  district: 'Beşiktaş',
  line1: '',
  postalCode: '',
  deliveryType: 'home',
  paymentMethod: 'card',
})

function formatTry(kurus) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format((Number(kurus) || 0) / 100)
}

const shippingKurus = computed(() => {
  if (form.deliveryType !== 'home') return 0
  return cart.subtotalKurus >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEE
})

const totalKurus = computed(() => (cart.subtotalKurus || 0) + shippingKurus.value)
const shippingLabel = computed(() =>
  shippingKurus.value === 0 ? 'Ücretsiz' : formatTry(shippingKurus.value)
)
const totalLabel = computed(() => formatTry(totalKurus.value))
const freeShipHint = computed(() => {
  if (form.deliveryType !== 'home') return null
  const left = FREE_SHIP_THRESHOLD - (cart.subtotalKurus || 0)
  if (left <= 0) return 'Kargo ücretsiz'
  return `${formatTry(left)} daha ekleyin, kargo bedava`
})

onMounted(async () => {
  await cart.refresh()
  if (!cart.items.length) {
    router.replace('/sepetim')
    return
  }
  if (auth.user) {
    form.fullName = `${auth.user.firstName} ${auth.user.lastName}`
    form.phone = auth.user.phone || ''
  }
})

async function submit() {
  error.value = ''
  if (!form.fullName.trim() || !form.phone.trim() || !form.line1.trim()) {
    error.value = 'Ad soyad, telefon ve adres zorunludur.'
    return
  }
  submitting.value = true
  try {
    const order = await api.post('/orders/checkout', {
      deliveryType: form.deliveryType,
      paymentMethod: form.paymentMethod,
      address: {
        fullName: form.fullName,
        phone: form.phone,
        city: form.city,
        district: form.district,
        line1: form.line1,
        postalCode: form.postalCode || undefined,
      },
    })
    await cart.refresh()
    router.push(`/siparis/${order.orderNumber}`)
  } catch (e) {
    error.value = e.message
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="container checkout">
    <h1>Ödeme</h1>
    <p v-if="!cart.items.length">
      Sepetiniz boş. <RouterLink to="/">Alışverişe devam et</RouterLink>
    </p>
    <div v-else class="checkout__layout">
      <form class="checkout__main" @submit.prevent="submit">
        <section class="checkout__card">
          <h2>Teslimat adresi</h2>
          <div class="checkout__grid">
            <label class="checkout__field">
              <span>Ad Soyad</span>
              <BaseInput v-model="form.fullName" placeholder="Ad Soyad" />
            </label>
            <label class="checkout__field">
              <span>Telefon</span>
              <BaseInput v-model="form.phone" placeholder="05xx xxx xx xx" />
            </label>
            <label class="checkout__field">
              <span>İl</span>
              <BaseInput v-model="form.city" placeholder="İl" />
            </label>
            <label class="checkout__field">
              <span>İlçe</span>
              <BaseInput v-model="form.district" placeholder="İlçe" />
            </label>
            <label class="checkout__field checkout__span">
              <span>Adres</span>
              <BaseInput v-model="form.line1" placeholder="Mahalle, sokak, bina no" />
            </label>
            <label class="checkout__field">
              <span>Posta kodu</span>
              <BaseInput v-model="form.postalCode" placeholder="Posta kodu" />
            </label>
          </div>
          <div class="checkout__delivery">
            <label class="checkout__radio">
              <input v-model="form.deliveryType" type="radio" value="home" />
              Adrese teslim
            </label>
            <label class="checkout__radio">
              <input v-model="form.deliveryType" type="radio" value="store" />
              Mağazadan teslim
            </label>
          </div>
        </section>

        <section class="checkout__card">
          <h2>Ödeme yöntemi</h2>
          <label class="checkout__pay">
            <span>Ödeme</span>
            <select v-model="form.paymentMethod">
              <option value="card">Kredi / Banka Kartı</option>
              <option value="transfer">Havale / EFT</option>
            </select>
          </label>
          <p class="checkout__hint">
            Kart bilgileri bu ödev klonunda işlenmez; sipariş onayında stub ödeme kaydı oluşur.
          </p>
        </section>

        <p v-if="error" class="err">{{ error }}</p>
        <BaseButton class="checkout__mobile-cta" type="submit" :disabled="submitting">
          {{ submitting ? 'Gönderiliyor…' : `${totalLabel} — Siparişi Onayla` }}
        </BaseButton>
      </form>

      <aside class="checkout__summary">
        <h2>Sipariş özeti</h2>
        <ul class="checkout__lines">
          <li v-for="item in cart.items" :key="item.id">
            <img :src="item.product.imageUrl" :alt="item.product.name" />
            <div>
              <p>{{ item.product.name }}</p>
              <span>{{ item.quantity }} adet</span>
            </div>
            <strong>{{ item.lineTotalLabel }}</strong>
          </li>
        </ul>
        <div class="checkout__totals">
          <p><span>Ara toplam</span><span>{{ cart.subtotalLabel }}</span></p>
          <p><span>Kargo</span><span>{{ shippingLabel }}</span></p>
          <p v-if="freeShipHint" class="checkout__ship-hint">{{ freeShipHint }}</p>
          <p class="checkout__total"><span>Toplam</span><span>{{ totalLabel }}</span></p>
        </div>
        <BaseButton type="button" :disabled="submitting" @click="submit">
          {{ submitting ? 'Gönderiliyor…' : 'Siparişi Onayla' }}
        </BaseButton>
        <RouterLink class="checkout__back" to="/sepetim">Sepete dön</RouterLink>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.checkout {
  padding: 24px 0 48px;
}
.checkout__layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  align-items: start;
}
.checkout__main {
  display: grid;
  gap: 16px;
}
.checkout__card {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 16px;
  display: grid;
  gap: 12px;
}
.checkout__card h2 {
  margin: 0;
  font-size: 1.05rem;
}
.checkout__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.checkout__field {
  display: grid;
  gap: 4px;
  font-size: 0.85rem;
  color: var(--pz-text-muted);
}
.checkout__span {
  grid-column: 1 / -1;
}
.checkout__delivery {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
}
.checkout__radio {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.95rem;
}
.checkout__pay {
  display: grid;
  gap: 6px;
  font-size: 0.9rem;
}
.checkout__pay select {
  padding: 8px 10px;
  border: 1px solid var(--pz-border);
  border-radius: 6px;
  font: inherit;
}
.checkout__hint {
  margin: 0;
  color: var(--pz-text-muted);
  font-size: 0.85rem;
}
.checkout__summary {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 16px;
  display: grid;
  gap: 12px;
  position: sticky;
  top: 12px;
}
.checkout__summary h2 {
  margin: 0;
  font-size: 1.05rem;
}
.checkout__lines {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
  max-height: 240px;
  overflow: auto;
}
.checkout__lines li {
  display: grid;
  grid-template-columns: 48px 1fr auto;
  gap: 8px;
  align-items: center;
  font-size: 0.85rem;
}
.checkout__lines img {
  width: 48px;
  height: 48px;
  object-fit: contain;
  border: 1px solid var(--pz-border);
  border-radius: 4px;
}
.checkout__lines p {
  margin: 0;
  line-height: 1.3;
}
.checkout__lines span {
  color: var(--pz-text-muted);
}
.checkout__totals {
  display: grid;
  gap: 6px;
  border-top: 1px solid var(--pz-border);
  padding-top: 10px;
}
.checkout__totals p {
  margin: 0;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.95rem;
}
.checkout__ship-hint {
  color: var(--pz-success);
  font-size: 0.85rem !important;
  justify-content: flex-start !important;
}
.checkout__total {
  font-weight: 800;
  font-size: 1.05rem !important;
  margin-top: 4px !important;
}
.checkout__back {
  text-align: center;
  color: var(--pz-blue);
  font-size: 0.9rem;
}
.checkout__mobile-cta {
  display: none;
}
.err {
  color: var(--pz-danger);
  margin: 0;
}
@media (max-width: 900px) {
  .checkout__layout {
    grid-template-columns: 1fr;
  }
  .checkout__grid {
    grid-template-columns: 1fr;
  }
  .checkout__mobile-cta {
    display: block;
  }
  .checkout__summary :deep(button) {
    display: none;
  }
}
</style>
