<script setup>
import { RouterLink } from 'vue-router'
import { footerPopularSections, footerTrustPills } from '@/data/footerPopular'
import {
  footerLowerColumns,
  footerSellerCtas,
  footerSideActions,
  footerSafetyEmail,
  footerSocial,
  footerAppLinks,
  footerTrustBadges,
  footerPaymentLogos,
  footerLegalLinks,
  footerCopyright,
} from '@/data/footerLower'

function isExternal(href) {
  return /^https?:\/\//i.test(href || '') || String(href || '').startsWith('mailto:')
}
</script>

<template>
  <footer class="footer">
    <div class="footer__seo">
      <div class="container footer__popular">
        <section
          v-for="sec in footerPopularSections"
          :key="sec.key"
          class="footer__popular-col"
          :class="{ 'footer__popular-col--wide': sec.wide }"
        >
          <h2 class="footer__popular-title">{{ sec.title }}</h2>
          <div class="footer__popular-links" :class="{ 'footer__popular-links--grid': sec.wide }">
            <RouterLink v-for="l in sec.links" :key="l.href + l.name" :to="l.href">
              {{ l.name }}
            </RouterLink>
          </div>
        </section>
      </div>

      <div class="container footer__trust">
        <div v-for="pill in footerTrustPills" :key="pill.title" class="footer__trust-item">
          <h3>{{ pill.title }}</h3>
          <p>{{ pill.text }}</p>
        </div>
      </div>
    </div>

    <div class="footer__lower">
      <div class="container footer__lower-grid">
        <div class="footer__cols">
          <section v-for="col in footerLowerColumns" :key="col.key" class="footer__col">
            <p class="footer__col-title">{{ col.title }}</p>
            <ul>
              <li v-for="l in col.links" :key="col.key + l.name">
                <a
                  v-if="l.href && (l.external || isExternal(l.href))"
                  :href="l.href"
                  target="_blank"
                  rel="noopener noreferrer"
                >{{ l.name }}</a>
                <RouterLink v-else-if="l.href" :to="l.href">{{ l.name }}</RouterLink>
                <span v-else>{{ l.name }}</span>
              </li>
            </ul>
          </section>
        </div>

        <aside class="footer__aside">
          <div class="footer__seller">
            <a
              v-for="cta in footerSellerCtas"
              :key="cta.name"
              class="footer__seller-btn"
              :class="`footer__seller-btn--${cta.variant}`"
              :href="cta.href"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ cta.name }}
            </a>
          </div>
          <div class="footer__aside-box">
            <p class="footer__aside-label">pazarama Dijital Asistan</p>
            <RouterLink
              v-for="a in footerSideActions"
              :key="a.name"
              class="footer__aside-btn"
              :to="a.href"
            >
              {{ a.name }}
            </RouterLink>
            <a class="footer__mail" :href="`mailto:${footerSafetyEmail}`">{{ footerSafetyEmail }}</a>
          </div>
          <div class="footer__social">
            <a
              v-for="s in footerSocial"
              :key="s.name"
              class="footer__social-link"
              :href="s.href"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="s.name"
            >
              {{ s.name[0] }}
            </a>
          </div>
        </aside>
      </div>

      <div class="container footer__badges">
        <div class="footer__trust-badges">
          <img
            v-for="b in footerTrustBadges"
            :key="b.alt"
            :src="b.src"
            :alt="b.alt"
            loading="lazy"
          />
        </div>
        <div class="footer__apps">
          <a
            v-for="app in footerAppLinks"
            :key="app.name"
            class="footer__app"
            :href="app.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ app.name }}
          </a>
        </div>
      </div>

      <div class="container footer__payments">
        <img
          v-for="p in footerPaymentLogos"
          :key="p.alt"
          :src="p.src"
          :alt="p.alt"
          loading="lazy"
        />
      </div>

      <div class="container footer__bottom">
        <span>{{ footerCopyright }}</span>
        <div class="footer__legal">
          <RouterLink v-for="l in footerLegalLinks" :key="l.href" :to="l.href">
            {{ l.name }}
          </RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 48px;
}
.footer__seo {
  background: #f3f3f6;
  color: #555665;
  padding: 36px 0 28px;
  border-top: 1px solid #e4e4ea;
}
.footer__popular {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 32px;
}
.footer__popular-title {
  margin: 0 0 14px;
  font-size: 15px;
  font-weight: 700;
  color: #1d1e32;
}
.footer__popular-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.footer__popular-links--grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 12px;
}
.footer__popular-links a {
  color: #555665;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.35;
}
.footer__popular-links a:hover {
  color: #1d1e32;
  text-decoration: underline;
}
.footer__trust {
  margin-top: 28px;
  padding-top: 22px;
  border-top: 1px solid #e4e4ea;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}
.footer__trust-item h3 {
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 700;
  color: #1d1e32;
}
.footer__trust-item p {
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: #6b6c7a;
}

.footer__lower {
  background: #fff;
  color: #555665;
  padding: 36px 0 24px;
  border-top: 1px solid #e4e4ea;
}
.footer__lower-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  gap: 32px;
}
.footer__cols {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}
.footer__col-title {
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 700;
  color: #1d1e32;
}
.footer__col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}
.footer__col a,
.footer__col span {
  color: #6b6c7a;
  font-size: 13px;
  line-height: 1.35;
}
.footer__col a:hover {
  color: #1d1e32;
  text-decoration: underline;
}

.footer__aside {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.footer__seller {
  display: grid;
  gap: 10px;
}
.footer__seller-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  text-align: center;
}
.footer__seller-btn--secondary {
  background: #eef1f8;
  color: #1d3a8a;
  border: 1px solid #d5dced;
}
.footer__seller-btn--primary {
  background: #e91e8c;
  color: #fff;
}
.footer__aside-box {
  padding: 14px;
  border-radius: 10px;
  background: #f6f2fb;
  display: grid;
  gap: 8px;
}
.footer__aside-label {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: #1d1e32;
}
.footer__aside-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  border-radius: 8px;
  border: 1px solid #d8d8e0;
  background: #fff;
  color: #1d1e32;
  font-size: 13px;
  font-weight: 600;
}
.footer__mail {
  font-size: 12px;
  color: #0731c3;
  word-break: break-all;
}
.footer__social {
  display: flex;
  gap: 8px;
}
.footer__social-link {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid #e4e4ea;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
  color: #555665;
  background: #fff;
}

.footer__badges {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid #e4e4ea;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  align-items: center;
}
.footer__trust-badges {
  display: flex;
  gap: 14px;
  align-items: center;
}
.footer__trust-badges img {
  height: 52px;
  width: auto;
  object-fit: contain;
}
.footer__apps {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.footer__app {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 110px;
  height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  background: #1d1e32;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}

.footer__payments {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px 14px;
  align-items: center;
}
.footer__payments img {
  height: 28px;
  width: auto;
  object-fit: contain;
}

.footer__bottom {
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px solid #e4e4ea;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 12px;
  color: #8a8a94;
}
.footer__legal {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}
.footer__legal a {
  color: #6b6c7a;
}
.footer__legal a:hover {
  color: #1d1e32;
  text-decoration: underline;
}

@media (max-width: 1100px) {
  .footer__lower-grid {
    grid-template-columns: 1fr;
  }
  .footer__cols {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 1000px) {
  .footer__popular {
    grid-template-columns: 1fr 1fr;
  }
  .footer__popular-links--grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .footer__trust {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 640px) {
  .footer__popular,
  .footer__trust,
  .footer__cols {
    grid-template-columns: 1fr;
  }
}
</style>
