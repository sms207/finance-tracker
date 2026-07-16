import type { Transaction } from '@/types'
import { formatDate } from '@/lib/utils'
import { categoryEmoji } from '@/lib/constants'
import TransactionAmount from '@/components/TransactionAmount'

interface Props { transaction: Transaction }

export default function TransactionCard({ transaction: t }: Props) {
    return (
        <div className="flex items-center justify-between py-3 border-b last:border-0">
            <div className="flex items-center gap-3">
                <span className="text-xl">{categoryEmoji[t.category]}</span>
                <div>
                    <p className="text-sm font-medium text-gray-800">{t.title}</p>
                    <p className="text-xs text-gray-400">
                        {t.category} · {formatDate(t.date)}
                    </p>
                </div>
            </div>
            <TransactionAmount type={t.type} amount={t.amount} />
        </div>
    )
}