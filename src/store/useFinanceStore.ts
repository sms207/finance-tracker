import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import type { Transaction, Budget, Category } from '@/types'
import { mockTransactions } from '@/data/mockData'

interface FinanceState {
    transactions: Transaction[]
    budgets: Budget[]

    // Transaction actions
    addTransaction: (t: Omit<Transaction, 'id'>) => void
    updateTransaction: (id: string, t: Omit<Transaction, 'id'>) => void
    deleteTransaction: (id: string) => void

    // Budget actions
    setBudget: (category: Category, limit: number) => void

    // Derived helpers
    getBalance: () => number
    getTotalIncome: () => number
    getTotalExpense: () => number
    getSpentByCategory: (category: Category) => number
}

export const useFinanceStore = create<FinanceState>()(
    persist(
        (set, get) => ({

            // ── Initial State ───────────────────────────────────────
            transactions: mockTransactions,
            budgets: [
                { category: 'Food', limit: 5000, spent: 0 },
                { category: 'Transport', limit: 2000, spent: 0 },
                { category: 'Bills', limit: 20000, spent: 0 },
                { category: 'Entertainment', limit: 1500, spent: 0 },
                { category: 'Other', limit: 3000, spent: 0 },
            ],

            // ── Transaction Actions ─────────────────────────────────
            addTransaction: (t) =>
                set((state) => ({
                    transactions: [{ ...t, id: uuidv4() }, ...state.transactions],
                })),

            updateTransaction: (id, t) =>
                set((state) => ({
                    transactions: state.transactions.map((tx) =>
                        tx.id === id ? { ...t, id } : tx
                    ),
                })),

            deleteTransaction: (id) =>
                set((state) => ({
                    transactions: state.transactions.filter((tx) => tx.id !== id),
                })),

            // ── Budget Actions ──────────────────────────────────────
            setBudget: (category, limit) =>
                set((state) => ({
                    budgets: state.budgets.map((b) =>
                        b.category === category ? { ...b, limit } : b
                    ),
                })),

            // ── Derived Helpers ─────────────────────────────────────
            getTotalIncome: () =>
                get().transactions
                    .filter((t) => t.type === 'income')
                    .reduce((sum, t) => sum + t.amount, 0),

            getTotalExpense: () =>
                get().transactions
                    .filter((t) => t.type === 'expense')
                    .reduce((sum, t) => sum + t.amount, 0),

            getBalance: () => get().getTotalIncome() - get().getTotalExpense(),

            getSpentByCategory: (category) =>
                get().transactions
                    .filter((t) => t.type === 'expense' && t.category === category)
                    .reduce((sum, t) => sum + t.amount, 0),
        }),

        {
            name: 'finance-tracker-store',   // localStorage key
            // Uncomment below when migrating to Firebase later:
            // partialize: (state) => ({ budgets: state.budgets })
        }
    )
)