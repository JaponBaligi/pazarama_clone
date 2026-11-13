<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  title: { type: String, required: true },
  banners: { type: Array, default: () => [] },
})
</script>

<template>
  <section class="opp">
    <h2 class="opp__title">{{ title }}</h2>
    <div class="opp__grid">
      <RouterLink
        v-for="(b, i) in banners"
        :key="b.img + i"
        class="opp__card"
        :to="b.href || '/'"
      >
        <img :src="b.img" :alt="b.alt || title" loading="lazy" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.opp {
  padding: 8px 0 20px;
}
.opp__title {
  margin: 0 0 12px;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--pz-navy);
}
.opp__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.opp__card {
  display: block;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  overflow: hidden;
  background: #fff;
  aspect-ratio: 790 / 418;
}
.opp__card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
@media (max-width: 900px) {
  .opp__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 560px) {
  .opp__grid {
    grid-template-columns: 1fr;
  }
}
</style>
