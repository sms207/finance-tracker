import { useState, useEffect } from 'react'
import { useFinanceStore } from '@/store/useFinanceStore'
import type { Transaction, Category, TransactionType } from '@/types'

interface Props {
  onClose: () => void
  editData: Transaction | null
}

const CATEGORIES: Category[] = [
  'Income',
  'Food',
  'Transport',
  'Bills',
  'Entertainment',
  'Other'
]

export default function TransactionForm({ onClose, editData }: Props) {
  const addTransaction = useFinanceStore((s) => s.addTransaction)
  const updateTransaction = useFinanceStore((s) => s.updateTransaction)

  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState<TransactionType>('expense')
  const [category, setCategory] = useState<Category>('Food')
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0])
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)

  // Populated fields when editing
  useEffect(() => {
    if (editData) {
      setTitle(editData.title)
      setAmount(editData.amount.toString())
      setType(editData.type)
      setCategory(editData.category)
      setDate(editData.date.split('T')[0])
      setNote(editData.note || '')
    } else {
      setTitle('')
      setAmount('')
      setType('expense')
      setCategory('Food')
      setDate(new Date().toISOString().split('T')[0])
      setNote('')
    }
  }, [editData])

  // Automatically update category when type changes
  useEffect(() => {
    if (!editData) {
      if (type === 'income') {
        setCategory('Income')
      } else {
        setCategory('Food')
      }
    }
  }, [type, editData])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validate instead of silently bailing out, so the user gets feedback.
    if (!title.trim()) {
      setError('Please enter a title.')
      return
    }
    const parsedAmount = Number(amount)
    if (!amount || isNaN(parsedAmount)) {
      setError('Please enter a valid amount.')
      return
    }
    if (parsedAmount <= 0) {
      setError('Amount must be greater than zero.')
      return
    }
    const parsedDate = new Date(date)
    if (isNaN(parsedDate.getTime())) {
      setError('Please enter a valid date.')
      return
    }

    const data = {
      title: title.trim(),
      amount: parsedAmount,
      type,
      category,
      date: parsedDate.toISOString(),
      note: note.trim() || undefined
    }

    try {
      if (editData) {
        updateTransaction(editData.id, data)
      } else {
        addTransaction(data)
      }
    } catch (err) {
      console.error('Failed to save transaction:', err)
      setError('Something went wrong while saving. Please try again.')
      return
    }

    onClose()
  }

  const inputCls = "w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white border-gray-300"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p
          role="alert"
          className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
        >
          {error}
        </p>
      )}

      {/* Type Toggle */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Transaction Type
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all border ${
              type === 'expense'
                ? 'bg-red-50 text-red-600 border-red-200 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            💸 Expense
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all border ${
              type === 'income'
                ? 'bg-green-50 text-green-600 border-green-200 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            💵 Income
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Grocery shopping"
            className={inputCls}
          />
        </div>

        {/* Amount */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Amount (₹)
          </label>
          <input
            type="number"
            required
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Category */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className={inputCls}
          >
            {type === 'income' ? (
              <option value="Income">Income</option>
            ) : (
              CATEGORIES.filter(c => c !== 'Income').map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))
            )}
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Date
          </label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputCls}
          />
        </div>
      </div>

      {/* Note */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
          Note (Optional)
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add details..."
          rows={2}
          className={inputCls}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
        >
          {editData ? 'Save Changes' : 'Add Transaction'}
        </button>
      </div>
    </form>
  )
}