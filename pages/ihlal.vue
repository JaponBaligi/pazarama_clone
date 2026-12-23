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
usePageSeo('İhlal Bildirimi | Pazarama', 'Ürün ve içerik ihlal bildirimi')
</script>
<template>
  <div class="container card box">
    <h1>İhlal Bildirimi</h1>
    <p>Fikri mülkiyet veya ürün güvenliği ihlalini bildirin. Eğitim klonunda form yalnızca istemci tarafında doğrulanır.</p>
    <form class="form" @submit.prevent="submit">
      <FormField label="Ad" :error="errors.name"><BaseInput v-model="form.name" /></FormField>
      <FormField label="E-posta" :error="errors.email"><BaseInput v-model="form.email" type="email" /></FormField>
      <FormField label="Bildirim" :error="errors.message"><BaseTextarea v-model="form.message" /></FormField>
      <BaseButton type="submit">Gönder</BaseButton>
    </form>
    <p v-if="sent">Bildiriminiz alındı.</p>
  </div>
</template>
<style scoped>
.box { padding: 20px; display: grid; gap: 12px; }
.form { display: grid; gap: 12px; max-width: 480px; }
</style>
