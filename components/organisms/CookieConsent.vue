<script setup lang="ts">
const KEY = 'pz_cookie_consent'
const visible = ref(false)

onMounted(() => {
  try {
    if (!localStorage.getItem(KEY)) visible.value = true
  } catch {
    visible.value = true
  }
})

function choose(value: 'accept' | 'reject' | 'manage') {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    /* ignore quota / private mode */
  }
  visible.value = false
  if (value === 'manage') {
    void navigateTo('/cerez-politikasi')
  }
}
</script>

<template>
  <ClientOnly>
    <CookieBar :visible="visible" @choose="choose" />
  </ClientOnly>
</template>
