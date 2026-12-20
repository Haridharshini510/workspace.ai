import type { ApiError } from '@/types/common'

const TOKEN_KEY = 'workspace_ai_token'

type QueryParams = Record<string, string | number | boolean | undefined>

/** Pulls the message out of the ApiError body the client throws, or uses the fallback. */
export function apiErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'object' && error !== null && 'error' in error && typeof error.error === 'string' && error.error) {
    return error.error
  }
  return fallback
}

function withQuery(path: string, params?: QueryParams): string {
  if (!params) return path
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) search.set(key, String(value))
  }
  const query = search.toString()
  return query ? `${path}?${query}` : path
}

class ApiClient {
  private baseUrl = '/api'

  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem(TOKEN_KEY)
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    return headers
  }

  private async request<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      headers: this.getAuthHeaders(),
      ...options,
    })
    if (res.status === 429) {
      window.dispatchEvent(new CustomEvent('rate-limited'))
    }

    if (!res.ok) {
      const body = (await res.json().catch(() => ({ error: res.statusText }))) as ApiError
      throw body
    }
    return res.json() as Promise<T>
  }

  get<T>(path: string, params?: QueryParams) {
    return this.request<T>(withQuery(path, params))
  }

  post<T>(path: string, body: unknown, params?: QueryParams) {
    return this.request<T>(withQuery(path, params), { method: 'POST', body: JSON.stringify(body) })
  }

  patch<T>(path: string, body: unknown) {
    return this.request<T>(path, { method: 'PATCH', body: JSON.stringify(body) })
  }

  del<T>(path: string) {
    return this.request<T>(path, { method: 'DELETE' })
  }
}

export const api = new ApiClient()
