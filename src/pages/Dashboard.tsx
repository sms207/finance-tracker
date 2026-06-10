import { Wallet, TrendingUp, TrendingDown } from 'lucide-react'
import { useFinanceStore } from '@/store/useFinanceStore'
import SummaryCard from '@/components/SummaryCard'
import MonthlyBarChart from '@/components/charts/MonthlyBarChart'
import CategoryPieChart from '@/components/charts/CategoryPieChart'
import TransactionCard from '@/components/TransactionCard'

export default function Dashboard() {
    const transactions = useFinanceStore((s) => s.transactions)
    const getBalance = useFinanceStore((s) => s.getBalance)
    const getTotalIncome = useFinanceStore((s) => s.getTotalIncome)
    const getTotalExpense = useFinanceStore((s) => s.getTotalExpense)

    const recent = [...transactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5)

    return (
        <div className="space-y-6">

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <SummaryCard
                    label="Balance"
                    amount={getBalance()}
                    icon={Wallet}
                    variant="balance"
                />
                <SummaryCard
                    label="Total Income"
                    amount={getTotalIncome()}
                    icon={TrendingUp}
                    variant="income"
                />
                <SummaryCard
                    label="Total Expenses"
                    amount={getTotalExpense()}
                    icon={TrendingDown}
                    variant="expense"
                />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <MonthlyBarChart transactions={transactions} />
                <CategoryPieChart transactions={transactions} />
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-xl shadow-sm p-5">
                <h2 className="text-sm font-semibold text-gray-600 mb-2">
                    Recent Transactions
                </h2>
                {recent.length === 0
                    ? <p className="text-sm text-gray-400 py-4 text-center">No transactions yet.</p>
                    : recent.map((t) => <TransactionCard key={t.id} transaction={t} />)
                }
            </div>

        </div>
    )
}