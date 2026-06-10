import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import type { Transaction } from '@/types'
import TransactionForm from '@/components/TransactionForm'
import TransactionList from '@/components/TransactionList'

export default function Transactions() {
    const [showForm, setShowForm] = useState(false)
    const [editData, setEditData] = useState<Transaction | null>(null)

    const openAdd = () => { setEditData(null); setShowForm(true) }

    const openEdit = (t: Transaction) => { setEditData(t); setShowForm(true) }

    const onClose = () => { setShowForm(false); setEditData(null) }

    return (
        <div className="space-y-4">

            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold text-gray-800">Transactions</h1>
                <button
                    onClick={openAdd}
                    className="flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                >
                    <Plus size={16} /> Add Transaction
                </button>
            </div>

            {/* Inline Form Panel */}
            {showForm && (
                <div className="bg-white rounded-xl shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold text-gray-700">
                            {editData ? 'Edit Transaction' : 'New Transaction'}
                        </h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                            <X size={16} />
                        </button>
                    </div>
                    <TransactionForm onClose={onClose} editData={editData} />
                </div>
            )}

            {/* List */}
            <TransactionList onEdit={openEdit} />

        </div>
    )
}