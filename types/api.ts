export interface ApiErrorBody {
  error: string
  code: string
}

export interface ApiListResponse<T> {
  items: T[]
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface SuggestionResponse {
  items: string[]
}

export interface RelatedResponse<T> {
  items: T[]
}

export type ApiResponse<T> = T
