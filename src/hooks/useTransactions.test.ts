import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useTransactions } from './useTransactions'
import { useFinanceStore } from '@/store/useFinanceStore'
import type { Transaction } from '@/types'

const transactions: Transaction[] = [
  { id: 'a', title: 'Salary', amount: 1000, type: 'income', category: 'Income', date: '2025-06-01' },
  { id: 'b', title: 'Groceries', amount: 200, type: 'expense', category: 'Food', date: '2025-06-15' },
  { id: 'c', title: 'Uber ride', amount: 120, type: 'expense', category: 'Transport', date: '2025-07-02' },
  { id: 'd', title: 'Grocery run', amount: 90, type: 'expense', category: 'Food', date: '2025-05-20' },
]

beforeEach(() => {
  useFinanceStore.setState({ transactions: transactions.map((t) => ({ ...t })) })
})

afterEach(() => {
  useFinanceStore.setState({ transactions: transactions.map((t) => ({ ...t })) })
})

describe('useTransactions', () => {
  it('returns all transactions sorted by date descending by default', () => {
    const { result } = renderHook(() => useTransactions())
    expect(result.current.filtered.map((t) => t.id)).toEqual(['c', 'b', 'a', 'd'])
  })

  it('derives unique available months sorted descending', () => {
    const { result } = renderHook(() => useTransactions())
    expect(result.current.availableMonths).toEqual(['2025-07', '2025-06', '2025-05'])
  })

  it('filters by case-insensitive search on title', () => {
    const { result } = renderHook(() => useTransactions())
    act(() => result.current.setSearch('grocer'))
    expect(result.current.filtered.map((t) => t.id)).toEqual(['b', 'd'])
  })

  it('filters by category', () => {
    const { result } = renderHook(() => useTransactions())
    act(() => result.current.setCategory('Transport'))
    expect(result.current.filtered.map((t) => t.id)).toEqual(['c'])
  })

  it('filters by month prefix', () => {
    const { result } = renderHook(() => useTransactions())
    act(() => result.current.setMonth('2025-06'))
    expect(result.current.filtered.map((t) => t.id)).toEqual(['b', 'a'])
  })

  it('combines search, category and month filters', () => {
    const { result } = renderHook(() => useTransactions())
    act(() => {
      result.current.setCategory('Food')
      result.current.setMonth('2025-06')
      result.current.setSearch('groceries')
    })
    expect(result.current.filtered.map((t) => t.id)).toEqual(['b'])
  })

  it('returns an empty array when nothing matches', () => {
    const { result } = renderHook(() => useTransactions())
    act(() => result.current.setSearch('nonexistent'))
    expect(result.current.filtered).toEqual([])
  })
})
