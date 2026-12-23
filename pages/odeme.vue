<script setup lang="ts">
import type { Address, Order } from '~/types/commerce'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'], ssr: false })

const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const router = useRouter()
const step = ref(1)
const form = reactive({
  fullName: '',
  phone: '',
  city: 'İstanbul',
  district: '',
  line1: '',
  deliveryType: 'home',
  paymentMethod: 'card',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
})
const { errors, validate } = useFormValidation()
const error = ref('')

watch(step, (value) => {
  ui.checkoutStep = value
}, { immediate: true })

onMounted(async () => {
  await cart.hydrate()
  if (auth.profile) {
    form.fullName = `${auth.profile.firstName} ${auth.profile.lastName}`.trim()
    form.phone = auth.profile.phone
  }
})

function next() {
  error.value = ''
  if (step.value === 1 && !validate(form, {
    fullName: { required: true },
    phone: { required: true, phone: true },
    city: { required: true },
    district: { required: true },
    line1: { required: true },
  })) return
  if (step.value === 2 && !form.deliveryType) {
    error.value = 'Teslimat tipi seçin.'
    return
  }
  step.value += 1
}

async function submit() {
  error.value = ''
  const rules: Record<string, { required?: boolean; pattern?: RegExp; patternMessage?: string }> = {
    paymentMethod: { required: true },
  }
  if (form.paymentMethod === 'card') {
    rules.cardName = { required: true }
    rules.cardNumber = { required: true, pattern: /^\d{16}$/, patternMessage: '16 haneli kart numarası girin.' }
    rules.expiry = { required: true, pattern: /^(0[1-9]|1[0-2])\/\d{2}$/, patternMessage: 'AA/YY biçiminde girin.' }
    rules.cvv = { required: true, pattern: /^\d{3,4}$/, patternMessage: 'CVV girin.' }
  }
  if (!validate(form, rules)) return
  if (!auth.profile) {
    error.value = 'Sipariş için oturum gerekli.'
    return
  }
  const shipping = cart.subtotalKurus >= 150000 || form.deliveryType === 'store' ? 0 : 4990
  const address: Address = {
    id: 'checkout',
    title: 'Teslimat',
    fullName: form.fullName,
    phone: form.phone,
    city: form.city,
    district: form.district,
    line1: form.line1,
    isDefault: false,
  }
  const orderNumber = `PZ-${Date.now().toString(36).toUpperCase()}`
  const payload: Omit<Order, 'id'> = {
    userId: auth.profile.uid,
    orderNumber,
    status: 'confirmed',
    deliveryType: form.deliveryType as 'home' | 'store',
    paymentMethod: form.paymentMethod as 'card' | 'cod',
    address,
    items: cart.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      color: item.color,
      size: item.size,
      quantity: item.quantity,
      priceKurus: item.priceKurus,
    })),
    subtotalKurus: cart.subtotalKurus,
    shippingKurus: shipping,
    totalKurus: cart.subtotalKurus + shipping,
    createdAt: new Date().toISOString(),
  }
  await useUserData().createOrder(payload)
  await cart.clear()
  ui.toast('Sipariş oluşturuldu.', 'success')
  router.push(`/siparis/${orderNumber}`)
}

usePageSeo('Ödeme | Pazarama', 'Adres, kargo ve ödeme adımları.')
</script>

<template>
  <div class="checkout">
    <BaseSpinner v-if="!cart.loaded" />
    <EmptyState v-else-if="cart.loadError" title="Sepet yüklenemedi" :text="cart.loadError" />
    <template v-else>
      <section v-if="step === 1" class="card block">
        <h1>Teslimat adresi</h1>
        <FormField label="Ad soyad" :error="errors.fullName"><BaseInput v-model="form.fullName" /></FormField>
        <FormField label="Telefon" :error="errors.phone"><BaseInput v-model="form.phone" /></FormField>
        <FormField label="İl" :error="errors.city"><BaseInput v-model="form.city" /></FormField>
        <FormField label="İlçe" :error="errors.district"><BaseInput v-model="form.district" /></FormField>
        <FormField label="Adres" :error="errors.line1"><BaseTextarea v-model="form.line1" /></FormField>
        <BaseButton @click="next">Kargoya geç</BaseButton>
      </section>
      <section v-else-if="step === 2" class="card block">
        <h1>Kargo</h1>
        <BaseSelect v-model="form.deliveryType" :options="[{ value: 'home', label: 'Adrese teslim' }, { value: 'store', label: 'Mağazadan al' }]" />
        <p v-if="error" class="err">{{ error }}</p>
        <div class="actions">
          <BaseButton variant="ghost" @click="step -= 1">Geri</BaseButton>
          <BaseButton @click="next">Ödemeye geç</BaseButton>
        </div>
      </section>
      <section v-else class="card block">
        <h1>Ödeme</h1>
        <BaseSelect v-model="form.paymentMethod" :options="[{ value: 'card', label: 'Kart (simüle)' }, { value: 'cod', label: 'Kapıda ödeme (simüle)' }]" />
        <template v-if="form.paymentMethod === 'card'">
          <FormField label="Kart üzerindeki isim" :error="errors.cardName"><BaseInput v-model="form.cardName" /></FormField>
          <FormField label="Kart numarası" :error="errors.cardNumber"><BaseInput v-model="form.cardNumber" /></FormField>
          <FormField label="Son kullanma" :error="errors.expiry"><BaseInput v-model="form.expiry" placeholder="AA/YY" /></FormField>
          <FormField label="CVV" :error="errors.cvv"><BaseInput v-model="form.cvv" /></FormField>
        </template>
        <p v-if="error" class="err">{{ error }}</p>
        <div class="actions">
          <BaseButton variant="ghost" @click="step -= 1">Geri</BaseButton>
          <BaseButton @click="submit">Siparişi onayla</BaseButton>
        </div>
      </section>
      <CheckoutSummary />
    </template>
  </div>
</template>

<style scoped>
.checkout { display: grid; gap: 16px; padding-bottom: 32px; }
.block {
  padding: 20px;
  display: grid;
  gap: 10px;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: 8px;
}
.block h1 { margin: 0 0 8px; font-size: 20px; color: #1d1e32; }
.actions { display: flex; gap: 8px; }
.err { color: var(--pz-danger); }
@media (min-width: 900px) {
  .checkout { grid-template-columns: 1fr 280px; }
}
</style>
