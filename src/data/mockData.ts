import type { Transaction } from '@/types'
import { v4 as uuidv4 } from 'uuid'

// npm install uuid @types/uuid
export const mockTransactions: Transaction[] = [
  { id: uuidv4(), title: 'Salary', amount: 80000, type: 'income',  category: 'Income',        date: '2025-06-01', note: 'Monthly salary' },
  { id: uuidv4(), title: 'Rent',   amount: 18000, type: 'expense', category: 'Bills',         date: '2025-06-02' },
  { id: uuidv4(), title: 'Swiggy', amount: 850,   type: 'expense', category: 'Food',          date: '2025-06-03' },
  { id: uuidv4(), title: 'Uber',   amount: 320,   type: 'expense', category: 'Transport',     date: '2025-06-04' },
  { id: uuidv4(), title: 'Netflix',amount: 649,   type: 'expense', category: 'Entertainment', date: '2025-06-05' },
  { id: uuidv4(), title: 'Freelance', amount: 25000, type: 'income', category: 'Income',      date: '2025-06-10' },
  { id: uuidv4(), title: 'Groceries', amount: 2200, type: 'expense', category: 'Food',        date: '2025-06-11' },
  { id: uuidv4(), title: 'Electricity', amount: 1100, type: 'expense', category: 'Bills',     date: '2025-06-12' },
]
