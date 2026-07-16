import { describe, it, expect } from 'vitest'
import { cn, formatCurrency, getMonthlySummary, getCategorySummary } from './utils'
import type { Transaction } from '@/types'

const tx = (over: Partial<Transaction>): Transaction => ({
  id: over.id ?? 'id',
  title: over.title ?? 'Item',
  amount: over.amount ?? 0,
  type: over.type ?? 'expense',
  category: over.category ?? 'Other',
  date: over.date ?? '2025-06-01',
  note: over.note,
})

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('a', 'b')).toBe('a b')
  })

  it('ignores falsy values', () => {
    const skip = false
    expect(cn('a', skip && 'b', undefined, null, 'c')).toBe('a c')
  })

  it('resolves conflicting tailwind classes keeping the last one', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4')
  })
})

describe('formatCurrency', () => {
  it('formats a positive amount as INR with no fraction digits', () => {
    // \u20b9 is the INR symbol; en-IN groups digits (1,234)
    expect(formatCurrency(1234)).toBe('\u20b91,234')
  })

  it('rounds to whole rupees', () => {
    expect(formatCurrency(999.6)).toBe('\u20b91,000')
  })

  it('formats zero', () => {
    expect(formatCurrency(0)).toBe('\u20b90')
  })

  it('formats negative amounts', () => {
    expect(formatCurrency(-500)).toBe('-\u20b9500')
  })

  it('groups large amounts using the Indian numbering system', () => {
    expect(formatCurrency(1000000)).toBe('\u20b910,00,000')
  })
})

describe('getMonthlySummary', () => {
  it('returns an empty array for no transactions', () => {
    expect(getMonthlySummary([])).toEqual([])
  })

  it('aggregates income and expense per month', () => {
    const result = getMonthlySummary([
      tx({ amount: 100, type: 'income', date: '2025-06-01' }),
      tx({ amount: 40, type: 'expense', date: '2025-06-15' }),
      tx({ amount: 10, type: 'expense', date: '2025-06-20' }),
    ])
    expect(result).toEqual([{ month: 'Jun 2025', income: 100, expense: 50 }])
  })

  it('splits totals across different months', () => {
    const result = getMonthlySummary([
      tx({ amount: 100, type: 'income', date: '2025-06-01' }),
      tx({ amount: 200, type: 'income', date: '2025-07-01' }),
    ])
    expect(result).toEqual([
      { month: 'Jun 2025', income: 100, expense: 0 },
      { month: 'Jul 2025', income: 200, expense: 0 },
    ])
  })
})

describe('getCategorySummary', () => {
  it('returns an empty array for no transactions', () => {
    expect(getCategorySummary([])).toEqual([])
  })

  it('ignores income transactions', () => {
    const result = getCategorySummary([
      tx({ amount: 100, type: 'income', category: 'Income' }),
    ])
    expect(result).toEqual([])
  })

  it('sums expenses grouped by category', () => {
    const result = getCategorySummary([
      tx({ amount: 100, type: 'expense', category: 'Food' }),
      tx({ amount: 50, type: 'expense', category: 'Food' }),
      tx({ amount: 30, type: 'expense', category: 'Transport' }),
      tx({ amount: 999, type: 'income', category: 'Income' }),
    ])
    expect(result).toEqual([
      { category: 'Food', total: 150 },
      { category: 'Transport', total: 30 },
    ])
  })
})
