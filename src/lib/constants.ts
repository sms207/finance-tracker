import type { Category } from '@/types'

export const CATEGORIES: Category[] = [
  'Income',
  'Food',
  'Transport',
  'Bills',
  'Entertainment',
  'Other',
]

// Categories a user can assign to an expense (everything except Income)
export const EXPENSE_CATEGORIES: Category[] = CATEGORIES.filter(
  (c) => c !== 'Income'
)

export const categoryEmoji: Record<Category, string> = {
  Income: '💵',
  Food: '🍔',
  Transport: '🚗',
  Bills: '🧾',
  Entertainment: '🎬',
  Other: '📦',
}
