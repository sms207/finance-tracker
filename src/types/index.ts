export type Category =
  | 'Income'
  | 'Food'
  | 'Transport'
  | 'Bills'
  | 'Entertainment'
  | 'Other'

export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  title: string
  amount: number
  type: TransactionType
  category: Category
  date: string        // ISO string
  note?: string
}

export interface Budget {
  category: Category
  limit: number
  spent: number
}

export interface MonthlySummary {
  month: string       // e.g. "Jan 2025"
  income: number
  expense: number
}

export interface CategorySummary {
  category: Category
  total: number
}
