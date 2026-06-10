import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { getMonthlySummary } from '@/lib/utils'
import type { Transaction } from '@/types'
import { formatCurrency } from '@/lib/utils'

interface Props { transactions: Transaction[] }

export default function MonthlyBarChart({ transactions }: Props) {
    const data = getMonthlySummary(transactions)

    return (
        <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-600 mb-4">
                Monthly Income vs Expense
            </h2>
            <ResponsiveContainer width="100%" height={240}>
                <BarChart data={data} barCategoryGap="30%">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                        dataKey="month"
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fill: '#6b7280' }}
                        tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                        formatter={(value) => formatCurrency(Number(value))}
                        contentStyle={{ fontSize: 13, borderRadius: 8 }}
                    />
                    <Legend wrapperStyle={{ fontSize: 13 }} />
                    <Bar dataKey="income" name="Income" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expense" name="Expense" fill="#f87171" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}