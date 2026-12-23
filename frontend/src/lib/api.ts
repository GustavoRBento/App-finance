import type {
  Category,
  Transaction,
  SummaryResponse,
  CreateCategoryInput,
  CreateTransactionInput,
} from '@/types'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Erro desconhecido' }))
    throw new Error(error.error || `HTTP ${res.status}`)
  }

  if (res.status === 204) return undefined as T
  return res.json()
}

// Categories
export async function getCategories(includeArchived = false): Promise<Category[]> {
  const url = includeArchived ? '/api/categories?includeArchived=true' : '/api/categories'
  return fetchJson(url)
}

export async function createCategory(data: CreateCategoryInput): Promise<Category> {
  return fetchJson('/api/categories', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateCategory(id: string, data: Partial<CreateCategoryInput>): Promise<Category> {
  return fetchJson(`/api/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) })
}

export async function archiveCategory(id: string, archived: boolean): Promise<Category> {
  return fetchJson(`/api/categories/${id}/archive`, {
    method: 'PATCH',
    body: JSON.stringify({ archived }),
  })
}

export async function deleteCategory(id: string, force = false): Promise<{ message?: string } | void> {
  const url = force ? `/api/categories/${id}?force=true` : `/api/categories/${id}`
  return fetchJson(url, { method: 'DELETE' })
}

// Transactions
export async function getTransactions(params?: {
  month?: string
  categoryId?: string
  type?: 'income' | 'expense'
}): Promise<Transaction[]> {
  const search = new URLSearchParams()
  if (params?.month) search.set('month', params.month)
  if (params?.categoryId) search.set('categoryId', params.categoryId)
  if (params?.type) search.set('type', params.type)
  const query = search.toString() ? `?${search.toString()}` : ''
  return fetchJson(`/api/transactions${query}`)
}

export async function createTransaction(data: CreateTransactionInput): Promise<Transaction> {
  return fetchJson('/api/transactions', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateTransaction(id: string, data: Partial<CreateTransactionInput>): Promise<Transaction> {
  return fetchJson(`/api/transactions/${id}`, { method: 'PUT', body: JSON.stringify(data) })
}

export async function deleteTransaction(id: string): Promise<void> {
  return fetchJson(`/api/transactions/${id}`, { method: 'DELETE' })
}

// Summary
export async function getSummary(month: string): Promise<SummaryResponse> {
  return fetchJson(`/api/summary?month=${month}`)
}