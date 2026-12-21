<script setup lang="ts">
import type { Review } from '~/types/commerce'

definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
const reviews = ref<Review[]>([])
const loading = ref(true)
const loadError = ref('')
const productId = ref('')
const comment = ref('')
const rating = ref('5')
const { errors, validate } = useFormValidation()

async function load() {
  loading.value = true
  loadError.value = ''
  const auth = useAuthStore()
  try {
    reviews.value = auth.profile ? await useUserData().listReviewsByUser(auth.profile.uid) : []
  } catch (err) {
    loadError.value = err instanceof Error ? err.message : 'Yorumlar yüklenemedi.'
  } finally {
    loading.value = false
  }
}

async function submit() {
  if (!validate({ productId: productId.value, comment: comment.value }, {
    productId: { required: true },
    comment: { required: true, min: 8 },
  })) return
  const auth = useAuthStore()
  if (!auth.profile) return
  const product = await useApi().get<{ id: string; name: string }>(`/api/products/${productId.value}`)
  await useUserData().createReview({
    userId: auth.profile.uid,
    productId: product.id,
    productName: product.name,
    rating: Number(rating.value),
    comment: comment.value,
    createdAt: new Date().toISOString(),
  })
  comment.value = ''
  await load()
}

onMounted(load)
usePageSeo('Yorumlarım | Pazar Clone', 'Ürün değerlendirmeleri')
</script>

<template>
  <div>
    <h1 class="page-title">Yorumlarım</h1>
    <form class="card box" @submit.prevent="submit">
      <FormField label="Ürün kodu" :error="errors.productId"><BaseInput v-model="productId" placeholder="p001" /></FormField>
      <FormField label="Puan">
        <BaseSelect v-model="rating" :options="['1','2','3','4','5'].map((item) => ({ value: item, label: item }))" />
      </FormField>
      <FormField label="Yorum" :error="errors.comment"><BaseTextarea v-model="comment" /></FormField>
      <BaseButton type="submit">Yorum ekle</BaseButton>
    </form>
    <BaseSpinner v-if="loading" />
    <EmptyState v-else-if="loadError" title="Yorumlar yüklenemedi" :text="loadError" />
    <EmptyState v-else-if="!reviews.length" title="Yorum yok" text="Satın aldığınız ürünlere yorum yazabilirsiniz." />
    <article v-for="review in reviews" :key="review.id" class="card box">
      <strong>{{ review.productName }}</strong>
      <BaseRating :value="review.rating" />
      <p>{{ review.comment }}</p>
    </article>
  </div>
</template>

<style scoped>
.box { padding: 12px; display: grid; gap: 8px; margin-bottom: 10px; }
</style>
