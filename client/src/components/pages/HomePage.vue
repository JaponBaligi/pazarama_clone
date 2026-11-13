<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import ProductShelf from '@/components/organisms/ProductShelf.vue'
import DynamicCategoryShelf from '@/components/organisms/DynamicCategoryShelf.vue'
import FeaturedCategoriesShelf from '@/components/organisms/FeaturedCategoriesShelf.vue'
import PopularStoresShelf from '@/components/organisms/PopularStoresShelf.vue'
import OpportunityBannerGrid from '@/components/organisms/OpportunityBannerGrid.vue'
import {
  homeShortcuts,
  homePills,
  homeHeroSlides,
  homeSidePromos,
  homePromoStrip,
} from '@/data/homeChrome'
import {
  homeTitledShelves,
  homeDynamicShelves,
  homeAfterDynamicTitledShelves,
} from '@/data/homeShelves'
import {
  homeDynamicShelfRepeats,
  homeSponsoredShelf,
  homeOpportunitySections,
} from '@/data/homeTail'

const homeDynamicRepeats = homeDynamicShelfRepeats
  .map((key) => homeDynamicShelves.find((s) => s.key === key))
  .filter(Boolean)

const slide = ref(0)
let timer

function nextSlide() {
  slide.value = (slide.value + 1) % homeHeroSlides.length
}

function prevSlide() {
  slide.value = (slide.value - 1 + homeHeroSlides.length) % homeHeroSlides.length
}

onMounted(() => {
  timer = setInterval(nextSlide, 5500)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="home">
    <section class="container shortcuts">
      <RouterLink
        v-for="item in homeShortcuts"
        :key="item.label"
        class="shortcut"
        :to="item.to"
        :aria-label="item.label"
      >
        <img :src="item.img" :alt="item.label" width="87" height="114" loading="lazy" />
      </RouterLink>
    </section>

    <section class="container pills-row">
      <div class="pills">
        <RouterLink
          v-for="pill in homePills"
          :key="pill.label"
          class="pill"
          :class="{ 'pill--active': pill.active }"
          :to="pill.to"
        >
          {{ pill.label }}
        </RouterLink>
      </div>
      <div class="side-tiles">
        <RouterLink
          v-for="tile in homeSidePromos.tiles"
          :key="tile.alt"
          class="side-tiles__item"
          :to="tile.to"
        >
          <img :src="tile.img" :alt="tile.alt" loading="lazy" />
        </RouterLink>
      </div>
    </section>

    <section class="container hero-row">
      <div class="carousel" aria-roledescription="carousel">
        <RouterLink
          class="carousel__slide"
          :to="homeHeroSlides[slide].to"
          :aria-label="homeHeroSlides[slide].alt"
        >
          <img
            :src="homeHeroSlides[slide].img"
            :alt="homeHeroSlides[slide].alt"
            width="806"
            height="435"
          />
        </RouterLink>
        <button class="carousel__nav carousel__nav--prev" type="button" aria-label="Önceki" @click="prevSlide">
          ‹
        </button>
        <button class="carousel__nav carousel__nav--next" type="button" aria-label="Sonraki" @click="nextSlide">
          ›
        </button>
        <div class="carousel__meta">{{ slide + 1 }}/{{ homeHeroSlides.length }}</div>
      </div>

      <aside class="side">
        <RouterLink
          v-for="bank in homeSidePromos.banks"
          :key="bank.alt"
          class="side__bank"
          :to="bank.to"
        >
          <img :src="bank.img" :alt="bank.alt" loading="lazy" />
        </RouterLink>
        <RouterLink class="side__feature" :to="homeSidePromos.feature.to">
          <img :src="homeSidePromos.feature.img" :alt="homeSidePromos.feature.alt" loading="lazy" />
        </RouterLink>
      </aside>
    </section>

    <section class="container promo-strip" aria-label="Kampanyalar">
      <RouterLink
        v-for="promo in homePromoStrip"
        :key="promo.alt"
        class="promo-strip__item"
        :to="promo.to"
      >
        <img :src="promo.img" :alt="promo.alt" loading="lazy" />
      </RouterLink>
    </section>

    <!-- Live order: titled carousel (Koton…) → dynamic banner shelves → Öne Çıkanlar → tabs -->
    <div class="container">
      <ProductShelf
        v-for="shelf in homeTitledShelves"
        :key="shelf.key"
        :title="shelf.title"
        :to="shelf.to"
        :items="shelf.products || []"
      />
    </div>

    <DynamicCategoryShelf
      v-for="dyn in homeDynamicShelves"
      :key="dyn.key"
      :tumu-to="dyn.tumuTo"
      :banner-img="dyn.bannerImg"
      :brands="dyn.brands"
      :items="dyn.products || []"
    />

    <div class="container">
      <ProductShelf
        v-for="shelf in homeAfterDynamicTitledShelves"
        :key="shelf.key"
        :title="shelf.title"
        :to="shelf.to"
        :items="shelf.products || []"
      />
    </div>

    <div class="container">
      <FeaturedCategoriesShelf />
    </div>

    <!-- Live tail: Popüler Mağazalar → [Reklam] Öne Çıkan Ürünler → Yudum/Einhell → Fırsatları grids -->
    <div class="container">
      <PopularStoresShelf />
    </div>

    <div class="container">
      <ProductShelf
        :title="homeSponsoredShelf.title"
        :to="homeSponsoredShelf.to"
        :reklam="homeSponsoredShelf.reklam"
        :items="homeSponsoredShelf.products || []"
        cart-cta="hover"
      />
    </div>

    <DynamicCategoryShelf
      v-for="dyn in homeDynamicRepeats"
      :key="`repeat-${dyn.key}`"
      :tumu-to="dyn.tumuTo"
      :banner-img="dyn.bannerImg"
      :brands="dyn.brands"
      :items="dyn.products || []"
    />

    <div class="container">
      <OpportunityBannerGrid
        v-for="sec in homeOpportunitySections"
        :key="sec.key"
        :title="sec.title"
        :banners="sec.banners"
      />
    </div>
  </div>
</template>

<style scoped>
.home {
  padding-bottom: 40px;
}
.shortcuts {
  display: flex;
  justify-content: center;
  gap: 18px;
  padding-block: 16px 8px;
}
.shortcut {
  flex: 0 0 var(--pz-shortcut);
  width: var(--pz-shortcut);
  height: var(--pz-shortcut-h);
  border-radius: var(--pz-radius);
  overflow: hidden;
}
.shortcut img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--pz-radius);
}
.pills-row {
  display: grid;
  grid-template-columns: minmax(0, var(--pz-hero-w)) var(--pz-side-w);
  gap: 18px;
  align-items: center;
  padding-block: 8px 12px;
}
.pills {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
}
.pills::-webkit-scrollbar {
  display: none;
}
.pill {
  flex: 0 0 auto;
  border: 0;
  border-radius: 9999px;
  padding: 0 14px;
  height: 37px;
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 600;
  color: #000;
  background: #f1f1f2;
  line-height: 1;
  transition: background 0.15s ease, color 0.15s ease;
}
.pill--active {
  background: #0731c3;
  color: #fff;
}
.pill:hover:not(.pill--active) {
  background: #e8e8ea;
}
.side-tiles {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
.side-tiles__item {
  display: block;
  border-radius: var(--pz-radius);
  overflow: hidden;
  height: 49px;
  background: #f6f6f8;
}
.side-tiles__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero-row {
  display: grid;
  grid-template-columns: minmax(0, var(--pz-hero-w)) var(--pz-side-w);
  gap: 18px;
  align-items: stretch;
}
.carousel {
  position: relative;
  border-radius: var(--pz-radius);
  overflow: hidden;
  background: #1d1e32;
  width: 100%;
  aspect-ratio: 806 / 435;
  max-height: var(--pz-hero-h);
}
.carousel__slide,
.carousel__slide img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.carousel__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.95);
  color: var(--pz-text);
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
  box-shadow: var(--pz-shadow);
}
.carousel__nav--prev {
  left: 10px;
}
.carousel__nav--next {
  right: 10px;
}
.carousel__meta {
  position: absolute;
  left: 12px;
  bottom: 10px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  padding: 3px 7px;
  border-radius: 4px;
}
.side {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: var(--pz-hero-h);
}
.side__bank,
.side__feature {
  display: block;
  border-radius: var(--pz-radius);
  overflow: hidden;
  background: #f6f6f8;
}
.side__bank {
  height: 44px;
  flex: 0 0 44px;
}
.side__feature {
  flex: 1;
  min-height: 0;
}
.side__bank img,
.side__feature img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.promo-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
  margin-bottom: 8px;
}
.promo-strip__item {
  display: block;
  border-radius: var(--pz-radius);
  overflow: hidden;
  background: #f6f6f8;
}
.promo-strip__item img {
  width: 100%;
  height: auto;
  display: block;
}
@media (max-width: 1100px) {
  .shortcuts {
    justify-content: flex-start;
    overflow-x: auto;
  }
  .pills-row,
  .hero-row {
    grid-template-columns: 1fr;
  }
  .side {
    height: auto;
  }
  .side__feature {
    min-height: 220px;
  }
  .promo-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 700px) {
  .promo-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
