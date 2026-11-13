<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const q = ref('')
const placeholder = ref('')

const PHRASE = 'Marka,ürün veya hizmet arayın...'
let timer
let i = 0
let deleting = false

function tick() {
  if (!deleting) {
    i += 1
    placeholder.value = PHRASE.slice(0, i)
    if (i >= PHRASE.length) {
      deleting = true
      timer = setTimeout(tick, 1800)
      return
    }
    timer = setTimeout(tick, 90)
  } else {
    // wipe then retype
    i = 0
    deleting = false
    placeholder.value = ''
    timer = setTimeout(tick, 400)
  }
}

function submit() {
  const query = q.value.trim()
  if (!query) return
  router.push({ name: 'search', query: { q: query } })
}

onMounted(() => {
  timer = setTimeout(tick, 300)
})

onUnmounted(() => {
  clearTimeout(timer)
})
</script>

<template>
  <form class="search" @submit.prevent="submit">
    <input
      v-model="q"
      class="search__input"
      type="search"
      :placeholder="placeholder"
      aria-label="Arama"
      autocomplete="off"
    />
    <button class="search__btn" type="submit" aria-label="Arama Yapın">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          d="M19.745 17.286l-3.8-3.8a8.712 8.712 0 10-2.459 2.459l3.8 3.8a.869.869 0 001.23 0 .874.874 0 00.229-1.459zM8.7 15.652a6.952 6.952 0 116.952-6.952A6.96 6.96 0 018.7 15.652z"
        />
      </svg>
    </button>
  </form>
</template>

<style scoped>
.search {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1 1 0%;
  min-width: 0;
  max-width: 719px;
  height: 50px;
}
.search__input {
  width: 100%;
  height: 50px;
  border: 0.8px solid #e4e4e8;
  background: #fff;
  border-radius: 6px;
  padding: 0 96px 0 16px;
  outline: none;
  font-size: 14px;
  font-weight: 600;
  color: #1d1e32;
}
.search__input::placeholder {
  color: #8a8a94;
  font-weight: 600;
  opacity: 1;
}
.search__input:focus {
  border-color: #0137f3;
}
.search__btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  border: 0;
  width: 36px;
  height: 36px;
  padding: 2px 8px;
  border-radius: 6px;
  background: #f2f4f6;
  color: #8a8a94;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.search__btn:hover {
  color: #0137f3;
}
</style>
