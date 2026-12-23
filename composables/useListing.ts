import type { ApiListResponse } from '~/types/api'
import type { Facets, Product } from '~/types/catalog'

export async function useListing(baseQuery: Record<string, string>) {
  const route = useRoute()
  const router = useRouter()
  const api = useApi()
  const page = computed(() => Number(route.query.page || 1))
  const sort = computed(() => String(route.query.sort || 'popular'))
  const brand = computed(() => String(route.query.brand || baseQuery.brand || ''))
  const color = computed(() => String(route.query.color || ''))
  const size = computed(() => String(route.query.size || ''))
  const minPrice = computed(() => String(route.query.minPrice || ''))
  const maxPrice = computed(() => String(route.query.maxPrice || ''))

  const query = computed(() => ({
    ...baseQuery,
    page: String(page.value),
    pageSize: '20',
    sort: sort.value === 'popular' ? '' : sort.value,
    brand: brand.value,
    color: color.value,
    size: size.value,
    minPrice: minPrice.value ? String(Number(minPrice.value) * 100) : '',
    maxPrice: maxPrice.value ? String(Number(maxPrice.value) * 100) : '',
    q: String(route.query.q || baseQuery.q || ''),
    deal: String(route.query.deal || baseQuery.deal || ''),
  }))

  const { data, pending, error, refresh } = await useAsyncData(
    () => `listing-${JSON.stringify(query.value)}`,
    async () => {
      const params = new URLSearchParams()
      for (const [key, value] of Object.entries(query.value)) {
        if (value) params.set(key, value)
      }
      const [list, facets] = await Promise.all([
        api.get<ApiListResponse<Product>>(`/api/products?${params.toString()}`),
        api.get<Facets>(`/api/facets?${params.toString()}`),
      ])
      return { list, facets }
    },
    { watch: [query] }
  )

  function patch(partial: Record<string, string>) {
    router.push({ query: { ...route.query, ...partial, page: partial.page || '1' } })
  }

  function patchPrice(payload: { minPrice: string; maxPrice: string }) {
    patch({ minPrice: payload.minPrice, maxPrice: payload.maxPrice })
  }

  return { data, pending, error, refresh, page, sort, brand, color, size, minPrice, maxPrice, patch, patchPrice }
}
