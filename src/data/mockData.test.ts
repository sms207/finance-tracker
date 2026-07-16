import { describe, it, expect } from 'vitest'
import { mockTransactions } from './mockData'

const CATEGORIES = ['Income', 'Food', 'Transport', 'Bills', 'Entertainment', 'Other']

describe('mockTransactions', () => {
  it('is a non-empty array', () => {
    expect(Array.isArray(mockTransactions)).toBe(true)
    expect(mockTransactions.length).toBeGreaterThan(0)
  })

  it('has a unique id for every transaction', () => {
    const ids = mockTransactions.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has valid shape for every transaction', () => {
    for (const t of mockTransactions) {
      expect(typeof t.title).toBe('string')
      expect(t.title.length).toBeGreaterThan(0)
      expect(typeof t.amount).toBe('number')
      expect(t.amount).toBeGreaterThan(0)
      expect(['income', 'expense']).toContain(t.type)
      expect(CATEGORIES).toContain(t.category)
      expect(t.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('marks every income transaction with the Income category', () => {
    for (const t of mockTransactions) {
      if (t.type === 'income') expect(t.category).toBe('Income')
    }
  })
})
