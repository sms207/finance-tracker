import { create } from 'zustand'
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import type { Transaction, Budget, Category } from '@/types'
import { mockTransactions } from '@/data/mockData'

// localStorage can throw (unavailable in private mode, quota exceeded, blocked
// by browser settings). The default persist storage swallows these silently,
// leaving writes lost with no signal. Wrap access so failures are logged
// instead of disappearing, while keeping the app usable in-memory.
const safeStorage: StateStorage = {
    getItem: (name) => {
        try {
            return localStorage.getItem(name)
        } catch (err) {
            console.error(`Failed to read "${name}" from localStorage:`, err)
            return null
        }
    },
    setItem: (name, value) => {
        try {
            localStorage.setItem(name, value)
        } catch (err) {
            console.error(`Failed to persist "${name}" to localStorage:`, err)
        }
    },
    removeItem: (name) => {
        try {
            localStorage.removeItem(name)
        } catch (err) {
            console.error(`Failed to remove "${name}" from localStorage:`, err)
        }
    },
}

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
            storage: createJSONStorage(() => safeStorage),
            // Surface (rather than swallow) failures while restoring persisted
            // state, e.g. corrupted/incompatible JSON in localStorage.
            onRehydrateStorage: () => (_state, error) => {
                if (error) {
                    console.error('Failed to rehydrate finance store from localStorage:', error)
                }
            },
            // Uncomment below when migrating to Firebase later:
            // partialize: (state) => ({ budgets: state.budgets })
        }
    )
)