# AGENTS.md

## Yığın

Nuxt 3, Vue 3, TypeScript strict, Pinia, Express JSON API, Firebase Auth/Firestore, Atomic Design.

## Kurallar

- Bileşenler `<script setup lang="ts">` ile yazılır. Options API kullanılmaz.
- Açık `any` yasaktır. Tipler `types/` altındadır.
- Atom store veya API çağırmaz.
- Molecule yalnızca prop/emit kullanır; store'a doğrudan erişmez.
- Organism composable veya store kullanabilir.
- Layout veri çekmez; yerleşim ve slot sağlar.
- Page `useAsyncData` / `useFetch` ile veri çeker.
- Katalog verisi Express JSON API'den gelir.
- Kullanıcıya özel veri Firebase'dedir. Pinia bu verinin istemci kopyasıdır.
- Firebase anahtarları boşsa yerel demo depo kullanılır; bu yol teslimdeki Firebase şartının yerine geçmez.
- Hedef sitenin logosu, ürün fotoğrafı ve metinleri kopyalanmaz.
- Gizli anahtarlar `.env` içindedir; repoya ve ajan bağlamına konmaz.

## Yapılmaması gerekenler

- json-server kullanmak
- PostgreSQL'e geri dönmek
- Molecule içinden Pinia çağırmak
- SSR sayfalarında `window` / `localStorage` kullanmak
