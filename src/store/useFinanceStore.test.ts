import { describe, it, expect, beforeEach } from 'vitest'
import { useFinanceStore } from './useFinanceStore'
import type { Transaction, Budget } from '@/types'

const baseTransactions: Transaction[] = [
  { id: 't1', title: 'Salary', amount: 1000, type: 'income', category: 'Income', date: '2025-06-01' },
  { id: 't2', title: 'Lunch', amount: 200, type: 'expense', category: 'Food', date: '2025-06-02' },
  { id: 't3', title: 'Dinner', amount: 300, type: 'expense', category: 'Food', date: '2025-06-03' },
  { id: 't4', title: 'Bus', amount: 50, type: 'expense', category: 'Transport', date: '2025-06-04' },
]

const baseBudgets: Budget[] = [
  { category: 'Food', limit: 5000, spent: 0 },
  { category: 'Transport', limit: 2000, spent: 0 },
]

beforeEach(() => {
  useFinanceStore.setState({
    transactions: baseTransactions.map((t) => ({ ...t })),
    budgets: baseBudgets.map((b) => ({ ...b })),
  })
})

describe('transaction actions', () => {
  it('addTransaction prepends a new transaction with a generated id', () => {
    useFinanceStore.getState().addTransaction({
      title: 'Coffee', amount: 80, type: 'expense', category: 'Food', date: '2025-06-05',
    })
    const { transactions } = useFinanceStore.getState()
    expect(transactions).toHaveLength(5)
    expect(transactions[0].title).toBe('Coffee')
    expect(transactions[0].id).toBeTruthy()
  })

  it('updateTransaction replaces fields while preserving the id', () => {
    useFinanceStore.getState().updateTransaction('t2', {
      title: 'Brunch', amount: 250, type: 'expense', category: 'Food', date: '2025-06-02',
    })
    const updated = useFinanceStore.getState().transactions.find((t) => t.id === 't2')
    expect(updated).toMatchObject({ id: 't2', title: 'Brunch', amount: 250 })
  })

  it('updateTransaction is a no-op for an unknown id', () => {
    const before = useFinanceStore.getState().transactions
    useFinanceStore.getState().updateTransaction('missing', {
      title: 'X', amount: 1, type: 'expense', category: 'Other', date: '2025-06-02',
    })
    expect(useFinanceStore.getState().transactions).toEqual(before)
  })

  it('deleteTransaction removes the matching transaction', () => {
    useFinanceStore.getState().deleteTransaction('t2')
    const { transactions } = useFinanceStore.getState()
    expect(transactions).toHaveLength(3)
    expect(transactions.some((t) => t.id === 't2')).toBe(false)
  })
})

describe('budget actions', () => {
  it('setBudget updates the limit for an existing category', () => {
    useFinanceStore.getState().setBudget('Food', 9999)
    const food = useFinanceStore.getState().budgets.find((b) => b.category === 'Food')
    expect(food?.limit).toBe(9999)
  })

  it('setBudget leaves other categories untouched', () => {
    useFinanceStore.getState().setBudget('Food', 9999)
    const transport = useFinanceStore.getState().budgets.find((b) => b.category === 'Transport')
    expect(transport?.limit).toBe(2000)
  })
})

describe('derived helpers', () => {
  it('getTotalIncome sums income transactions', () => {
    expect(useFinanceStore.getState().getTotalIncome()).toBe(1000)
  })

  it('getTotalExpense sums expense transactions', () => {
    expect(useFinanceStore.getState().getTotalExpense()).toBe(550)
  })

  it('getBalance returns income minus expense', () => {
    expect(useFinanceStore.getState().getBalance()).toBe(450)
  })

  it('getSpentByCategory sums expenses for a category', () => {
    expect(useFinanceStore.getState().getSpentByCategory('Food')).toBe(500)
    expect(useFinanceStore.getState().getSpentByCategory('Transport')).toBe(50)
  })

  it('getSpentByCategory returns 0 for a category with no expenses', () => {
    expect(useFinanceStore.getState().getSpentByCategory('Entertainment')).toBe(0)
  })

  it('derived helpers reflect changes after adding a transaction', () => {
    useFinanceStore.getState().addTransaction({
      title: 'Bonus', amount: 500, type: 'income', category: 'Income', date: '2025-06-06',
    })
    expect(useFinanceStore.getState().getTotalIncome()).toBe(1500)
    expect(useFinanceStore.getState().getBalance()).toBe(950)
  })
})
