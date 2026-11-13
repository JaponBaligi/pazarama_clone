<script setup>
import { reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseInput from '@/components/atoms/BaseInput.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const error = ref('')
const form = reactive({
  email: '',
  password: '',
  firstName: '',
  lastName: '',
  phone: '',
})

async function submit() {
  error.value = ''
  try {
    await auth.register(form)
    router.push('/hesabim')
  } catch (e) {
    error.value = e.message
  }
}
</script>

<template>
  <div class="container auth">
    <div class="auth__card">
      <h1>Kayıt Ol</h1>
      <p class="auth__hint">Pazarama hesabı oluştur (ödev klonu).</p>
      <form @submit.prevent="submit">
        <label class="auth__field">
          <span>Ad</span>
          <BaseInput v-model="form.firstName" placeholder="Ad" />
        </label>
        <label class="auth__field">
          <span>Soyad</span>
          <BaseInput v-model="form.lastName" placeholder="Soyad" />
        </label>
        <label class="auth__field">
          <span>E-posta</span>
          <BaseInput v-model="form.email" type="email" placeholder="E-posta" />
        </label>
        <label class="auth__field">
          <span>Telefon</span>
          <BaseInput v-model="form.phone" placeholder="Telefon" />
        </label>
        <label class="auth__field">
          <span>Şifre</span>
          <BaseInput v-model="form.password" type="password" placeholder="Şifre" />
        </label>
        <p v-if="error" class="err">{{ error }}</p>
        <BaseButton type="submit">Kayıt Ol</BaseButton>
      </form>
      <p class="auth__alt">Zaten üye misin? <RouterLink to="/giris">Giriş yap</RouterLink></p>
    </div>
  </div>
</template>

<style scoped>
.auth {
  max-width: 440px;
  padding: 40px 0 56px;
}
.auth__card {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 24px;
  box-shadow: var(--pz-shadow);
}
.auth__card h1 {
  margin: 0 0 6px;
}
.auth__hint {
  margin: 0 0 16px;
  color: var(--pz-text-muted);
  font-size: 0.85rem;
}
form {
  display: grid;
  gap: 12px;
}
.auth__field {
  display: grid;
  gap: 4px;
  font-size: 0.85rem;
  color: var(--pz-text-muted);
}
.auth__alt {
  margin: 16px 0 0;
  font-size: 0.95rem;
}
.err {
  color: var(--pz-danger);
  margin: 0;
}
</style>
