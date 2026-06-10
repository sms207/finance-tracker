import type { Transaction } from '@/types'
import { formatCurrency, cn } from '@/lib/utils'
import { format } from 'date-fns'

const categoryEmoji: Record<string, string> = {
    Income: '💵',
    Food: '🍔',
    Transport: '🚗',
    Bills: '🧾',
    Entertainment: '🎬',
    Other: '📦',
}

interface Props { transaction: Transaction }

export default function TransactionCard({ transaction: t }: Props) {
    const isIncome = t.type === 'income'

    return (
        <div className="flex items-center justify-between py-3 border-b last:border-0">
            <div className="flex items-center gap-3">
                <span className="text-xl">{categoryEmoji[t.category]}</span>
                <div>
                    <p className="text-sm font-medium text-gray-800">{t.title}</p>
                    <p className="text-xs text-gray-400">
                        {t.category} · {format(new Date(t.date), 'dd MMM yyyy')}
                    </p>
                </div>
            </div>
            <span className={cn(
                'text-sm font-semibold',
                isIncome ? 'text-green-600' : 'text-red-500'
            )}>
                {isIncome ? '+' : '-'}{formatCurrency(t.amount)}
            </span>
        </div>
    )
}