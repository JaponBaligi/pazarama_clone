<script setup lang="ts">
defineProps<{ modelValue: string; suggestions?: string[] }>()
const emit = defineEmits<{ 'update:modelValue': [value: string]; submit: []; pick: [value: string] }>()

const PHRASE = 'Marka,ürün veya hizmet arayın...'
const placeholder = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
let index = 0
let holding = false

function tick() {
  if (!holding) {
    index += 1
    placeholder.value = PHRASE.slice(0, index)
    if (index >= PHRASE.length) {
      holding = true
      timer = setTimeout(tick, 2000)
      return
    }
    timer = setTimeout(tick, 60)
    return
  }
  index = 1
  holding = false
  placeholder.value = PHRASE.slice(0, 1)
  timer = setTimeout(tick, 60)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    placeholder.value = PHRASE
    return
  }
  timer = setTimeout(tick, 300)
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <form class="search" @submit.prevent="emit('submit')">
    <input
      class="search__input"
      type="search"
      :value="modelValue"
      :placeholder="placeholder"
      aria-label="Arama"
      autocomplete="off"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    >
    <button class="search__btn" type="submit" aria-label="Ara">
      <BaseIcon name="search" />
    </button>
    <ul v-if="suggestions?.length" class="search__suggest">
      <li v-for="item in suggestions" :key="item">
        <button type="button" @click="emit('pick', item)">{{ item }}</button>
      </li>
    </ul>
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
  padding: 0 56px 0 16px;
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
.search__suggest {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + 4px);
  margin: 0;
  padding: 6px 0;
  list-style: none;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  z-index: 40;
  box-shadow: 0 8px 20px rgba(29, 30, 50, 0.08);
}
.search__suggest button {
  width: 100%;
  border: 0;
  background: transparent;
  text-align: left;
  padding: 8px 12px;
  cursor: pointer;
}
</style>
