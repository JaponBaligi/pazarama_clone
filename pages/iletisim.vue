<script setup lang="ts">
const form = reactive({ name: '', email: '', message: '' })
const sent = ref(false)
const { errors, validate } = useFormValidation()
function submit() {
  sent.value = false
  if (!validate(form, {
    name: { required: true },
    email: { required: true, email: true },
    message: { required: true, min: 8 },
  })) return
  sent.value = true
}
usePageSeo('İletişim | Pazar Clone', 'İletişim formu')
</script>
<template>
  <form class="container card box" @submit.prevent="submit">
    <h1>İletişim</h1>
    <FormField label="Ad" :error="errors.name"><BaseInput v-model="form.name" /></FormField>
    <FormField label="E-posta" :error="errors.email"><BaseInput v-model="form.email" type="email" /></FormField>
    <FormField label="Mesaj" :error="errors.message"><BaseTextarea v-model="form.message" /></FormField>
    <p v-if="sent">Mesajınız alındı. Bu form eğitim demosudur.</p>
    <BaseButton type="submit">Gönder</BaseButton>
  </form>
</template>
<style scoped>
.box { padding: 20px; display: grid; gap: 10px; }
</style>
