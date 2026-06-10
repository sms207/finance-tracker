import { useMemo, useState } from 'react'
import { useFinanceStore } from '@/store/useFinanceStore'
import type { Category } from '@/types'

export function useTransactions() {
    const transactions = useFinanceStore((s) => s.transactions)

    const [search, setSearch] = useState('')
    const [category, setCategory] = useState<Category | 'All'>('All')
    const [month, setMonth] = useState<string>('All')   // e.g. "2025-06"

    const filtered = useMemo(() => {
        return transactions
            .filter((t) => {
                const matchSearch = t.title.toLowerCase().includes(search.toLowerCase())
                const matchCategory = category === 'All' || t.category === category
                const matchMonth = month === 'All' || t.date.startsWith(month)
                return matchSearch && matchCategory && matchMonth
            })
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }, [transactions, search, category, month])

    // Unique months derived from transactions for dropdown
    const availableMonths = useMemo(() => {
        const months = [...new Set(transactions.map((t) => t.date.slice(0, 7)))]
        return months.sort().reverse()
    }, [transactions])

    return {
        filtered,
        search, setSearch,
        category, setCategory,
        month, setMonth,
        availableMonths,
    }
}