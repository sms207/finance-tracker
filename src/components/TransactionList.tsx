import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { useFinanceStore } from '@/store/useFinanceStore'
import { useTransactions } from '@/hooks/useTransactions'
import type { Transaction, Category } from '@/types'
import { formatCurrency, cn } from '@/lib/utils'
import { format } from 'date-fns'

const CATEGORIES: Category[] = [
    'Income', 'Food', 'Transport', 'Bills', 'Entertainment', 'Other'
]

const categoryEmoji: Record<string, string> = {
    Income: '💵', Food: '🍔', Transport: '🚗',
    Bills: '🧾', Entertainment: '🎬', Other: '📦',
}

interface Props {
    onEdit: (t: Transaction) => void
}

export default function TransactionList({ onEdit }: Props) {
    const deleteTransaction = useFinanceStore((s) => s.deleteTransaction)
    const [confirmId, setConfirmId] = useState<string | null>(null)

    const {
        filtered, search, setSearch,
        category, setCategory,
        month, setMonth,
        availableMonths,
    } = useTransactions()

    const inputCls = "border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"

    return (
        <div className="bg-white rounded-xl shadow-sm p-5 space-y-4">

            {/* ── Filters ── */}
            <div className="flex flex-wrap gap-2">
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search transactions..."
                    className={cn(inputCls, 'flex-1 min-w-[160px]')}
                />
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category | 'All')}
                    className={inputCls}
                >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className={inputCls}
                >
                    <option value="All">All Months</option>
                    {availableMonths.map((m) => (
                        <option key={m} value={m}>{m}</option>
                    ))}
                </select>
            </div>

            {/* ── Count ── */}
            <p className="text-xs text-gray-400">
                {filtered.length} transaction{filtered.length !== 1 ? 's' : ''} found
            </p>

            {/* ── List ── */}
            {filtered.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">
                    No transactions match your filters.
                </p>
            ) : (
                <div className="divide-y">
                    {filtered.map((t) => (
                        <div key={t.id} className="flex items-center justify-between py-3 gap-3">

                            {/* Left */}
                            <div className="flex items-center gap-3 min-w-0">
                                <span className="text-xl flex-shrink-0">
                                    {categoryEmoji[t.category]}
                                </span>
                                <div className="min-w-0">
                                    <p className="text-sm font-medium text-gray-800 truncate">{t.title}</p>
                                    <p className="text-xs text-gray-400">
                                        {t.category} · {format(new Date(t.date), 'dd MMM yyyy')}
                                    </p>
                                    {t.note && (
                                        <p className="text-xs text-gray-400 italic truncate">{t.note}</p>
                                    )}
                                </div>
                            </div>

                            {/* Right */}
                            <div className="flex items-center gap-2 flex-shrink-0">
                                <span className={cn(
                                    'text-sm font-semibold',
                                    t.type === 'income' ? 'text-green-600' : 'text-red-500'
                                )}>
                                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                                </span>

                                <button
                                    onClick={() => onEdit(t)}
                                    className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                                >
                                    <Pencil size={14} />
                                </button>

                                {/* Delete with confirm */}
                                {confirmId === t.id ? (
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => { deleteTransaction(t.id); setConfirmId(null) }}
                                            className="text-xs px-2 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                                        >
                                            Yes
                                        </button>
                                        <button
                                            onClick={() => setConfirmId(null)}
                                            className="text-xs px-2 py-1 border rounded-lg hover:bg-gray-50"
                                        >
                                            No
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => setConfirmId(t.id)}
                                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                )}
                            </div>

                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}