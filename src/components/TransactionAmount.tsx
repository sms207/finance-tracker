import type { TransactionType } from '@/types'
import { cn, formatCurrency } from '@/lib/utils'

interface Props {
    type: TransactionType
    amount: number
    className?: string
}

export default function TransactionAmount({ type, amount, className }: Props) {
    const isIncome = type === 'income'

    return (
        <span
            className={cn(
                'text-sm font-semibold',
                isIncome ? 'text-green-600' : 'text-red-500',
                className
            )}
        >
            {isIncome ? '+' : '-'}{formatCurrency(amount)}
        </span>
    )
}
