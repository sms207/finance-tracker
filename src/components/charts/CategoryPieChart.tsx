import {
    PieChart, Pie, Cell, Tooltip,
    Legend, ResponsiveContainer
} from 'recharts'
import { getCategorySummary } from '@/lib/utils'
import type { Transaction } from '@/types'
import { formatCurrency } from '@/lib/utils'

interface Props { transactions: Transaction[] }

const COLORS = ['#4f46e5', '#f87171', '#34d399', '#fbbf24', '#a78bfa', '#60a5fa']

export default function CategoryPieChart({ transactions }: Props) {
    const data = getCategorySummary(transactions)

    return (
        <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-600 mb-4">
                Expense by Category
            </h2>
            <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="total"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={3}
                    >
                        {data.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value) => formatCurrency(Number(value))}
                        contentStyle={{ fontSize: 13, borderRadius: 8 }}
                    />
                    <Legend
                        wrapperStyle={{ fontSize: 12 }}
                        formatter={(value) => value}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}