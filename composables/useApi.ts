import type { ApiErrorBody } from '~/types/api'

type FetchMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export function useApi() {
  const config = useRuntimeConfig()
  const base = String(config.public.apiBase)

  async function request<T>(
    path: string,
    options: { method?: FetchMethod; body?: Record<string, unknown> } = {}
  ): Promise<T> {
    try {
      return await $fetch<T>(`${base}${path}`, {
        method: options.method || 'GET',
        body: options.body,
      })
    } catch (error) {
      const err = error as { data?: ApiErrorBody; message?: string }
      throw new Error(err.data?.error || err.message || 'İstek başarısız')
    }
  }

  return {
    get: <T>(path: string) => request<T>(path),
  }
}
