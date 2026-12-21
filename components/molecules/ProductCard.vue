<script setup lang="ts">
import type { Product } from '~/types/catalog'
defineProps<{ product: Product }>()
defineEmits<{ preview: []; favorite: [] }>()
</script>

<template>
  <article class="card product">
    <NuxtLink :to="`/urun/${product.slug}`">
      <img class="product__img" :src="product.imageUrl" :alt="product.name" width="400" height="400">
      <h3>{{ product.name }}</h3>
    </NuxtLink>
    <ProductRating :rating="product.rating" :count="product.reviewCount" />
    <ProductPrice :kurus="product.priceKurus" :compare-at="product.compareAtKurus" />
    <div class="product__actions">
      <BaseButton variant="ghost" @click="$emit('preview')">Önizle</BaseButton>
      <BaseButton variant="ghost" @click="$emit('favorite')">Favori</BaseButton>
    </div>
  </article>
</template>

<style scoped>
.product { padding: 12px; display: grid; gap: 8px; }
.product__img { width: 100%; aspect-ratio: 1; object-fit: cover; background: #f8fafc; }
.product h3 { font-size: 0.95rem; margin: 8px 0 0; min-height: 2.6em; }
.product__actions { display: flex; gap: 8px; }
</style>
