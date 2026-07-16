import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format } from 'date-fns'
import type { Transaction, MonthlySummary, CategorySummary } from '@/types'

// shadcn utility
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format currency in INR
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

// Format an ISO date string for display, e.g. "05 Jun 2025"
export function formatDate(date: string): string {
  return format(new Date(date), 'dd MMM yyyy')
}

// Return a copy of the items sorted by date, newest first
export function sortByDateDesc<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

// Sum the amounts of a list of transactions
export function sumAmount(transactions: Transaction[]): number {
  return transactions.reduce((sum, t) => sum + t.amount, 0)
}

// Derive monthly bar chart data from transactions
export function getMonthlySummary(transactions: Transaction[]): MonthlySummary[] {
  const map: Record<string, MonthlySummary> = {}
  transactions.forEach(t => {
    const month = format(new Date(t.date), 'MMM yyyy')
    if (!map[month]) map[month] = { month, income: 0, expense: 0 }
    t.type === 'income'
      ? (map[month].income += t.amount)
      : (map[month].expense += t.amount)
  })
  return Object.values(map)
}

// Derive category pie chart data
export function getCategorySummary(transactions: Transaction[]): CategorySummary[] {
  const map: Record<string, number> = {}
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount
    })
  return Object.entries(map).map(([category, total]) => ({
    category: category as any,
    total,
  }))
}
