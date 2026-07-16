import { useFinanceStore } from '@/store/useFinanceStore'
import { formatCurrency, cn } from '@/lib/utils'
import type { Category } from '@/types'

const categoryEmoji: Record<string, string> = {
    Food: '🍔', Transport: '🚗', Bills: '🧾',
    Entertainment: '🎬', Other: '📦',
}

export default function Budget() {
    const budgets = useFinanceStore((s) => s.budgets)
    const setBudget = useFinanceStore((s) => s.setBudget)
    const getSpentByCategory = useFinanceStore((s) => s.getSpentByCategory)

    return (
        <div className="space-y-4">
            <h1 className="text-lg font-semibold text-gray-800">Budget Limits</h1>

            {budgets
                .filter((b) => b.category !== 'Income')
                .map((b) => {
                    const spent = getSpentByCategory(b.category)
                    const pct = Math.min((spent / b.limit) * 100, 100)
                    const over = spent > b.limit

                    return (
                        <div key={b.category} className="bg-white rounded-xl shadow-sm p-5 space-y-3">

                            {/* Header */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">{categoryEmoji[b.category]}</span>
                                    <span className="text-sm font-medium text-gray-700">{b.category}</span>
                                    {over && (
                                        <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">
                                            Over budget
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                    <span>{formatCurrency(spent)}</span>
                                    <span>/</span>
                                    <input
                                        type="number"
                                        value={b.limit}
                                        min={0}
                                        onChange={(e) => {
                                            // Number('') is NaN; fall back to 0 so a
                                            // cleared field doesn't corrupt the limit
                                            // and break the progress bar math.
                                            const next = Number(e.target.value)
                                            setBudget(b.category as Category, Number.isFinite(next) && next >= 0 ? next : 0)
                                        }}
                                        className="w-24 border rounded px-2 py-0.5 text-xs text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
                                    />
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className={cn(
                                        'h-full rounded-full transition-all duration-500',
                                        over ? 'bg-red-500'
                                            : pct > 75 ? 'bg-yellow-400'
                                                : 'bg-indigo-500'
                                    )}
                                    style={{ width: `${pct}%` }}
                                />
                            </div>

                            {/* Footer */}
                            <p className="text-xs text-gray-400">
                                {over
                                    ? `${formatCurrency(spent - b.limit)} over limit`
                                    : `${formatCurrency(b.limit - spent)} remaining`
                                }
                            </p>

                        </div>
                    )
                })}
        </div>
    )
}