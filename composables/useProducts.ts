import type { ApiListResponse } from '~/types/api'
import type { Product } from '~/types/catalog'

export function useProducts() {
  const api = useApi()

  function list(query: Record<string, string | number | undefined> = {}) {
    const params = new URLSearchParams()
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== '') params.set(key, String(value))
    }
    const suffix = params.toString() ? `?${params.toString()}` : ''
    return api.get<ApiListResponse<Product>>(`/api/products${suffix}`)
  }

  function byId(id: string) {
    return api.get<Product>(`/api/products/${id}`)
  }

  return { list, byId }
}
