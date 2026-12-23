export type TransactionType = 'income' | 'expense'

export interface Category {
  id: string
  name: string
  description: string | null
  type: TransactionType
  color: string
  icon: string
  archived: boolean
  createdAt: string
  updatedAt: string
}

export interface Transaction {
  id: string
  description: string
  amountCents: number
  type: TransactionType
  date: string // YYYY-MM-DD
  categoryId: string
  category: Category
  createdAt: string
  updatedAt: string
}

export interface SummaryResponse {
  month: string
  totalIncome: number
  totalExpense: number
  balance: number
  categories: Array<{
    categoryId: string
    name: string
    type: TransactionType
    color: string
    icon: string
    total: number
  }>
  transactionsCount: number
}

export interface CreateCategoryInput {
  name: string
  description?: string
  type: TransactionType
  color?: string
  icon?: string
}

export interface CreateTransactionInput {
  description: string
  amountCents: number
  type: TransactionType
  date: string // YYYY-MM-DD
  categoryId: string
}