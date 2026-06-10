import { cn, formatCurrency } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface Props {
    label: string
    amount: number
    icon: LucideIcon
    variant: 'balance' | 'income' | 'expense'
}

const styles = {
    balance: 'bg-indigo-600 text-white',
    income: 'bg-green-50  text-green-700',
    expense: 'bg-red-50    text-red-600',
}

export default function SummaryCard({ label, amount, icon: Icon, variant }: Props) {
    return (
        <div className={cn('rounded-xl p-5 flex items-center gap-4 shadow-sm', styles[variant])}>
            <div className="p-2 bg-white/20 rounded-lg">
                <Icon size={22} />
            </div>
            <div>
                <p className="text-xs opacity-75 font-medium uppercase tracking-wide">{label}</p>
                <p className="text-xl font-bold mt-0.5">{formatCurrency(amount)}</p>
            </div>
        </div>
    )
}