import { useState } from 'react'
import { motion } from 'framer-motion'
import { getExpenses, saveExpenses } from '../utils'

const AddExpense = () => {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')

  const handleAdd = () => {
    if (!title.trim() || !amount || !category.trim()) return

    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category: category.trim(),
    }

    const expenses = getExpenses()
    saveExpenses([newExpense, ...expenses])

    setTitle('')
    setAmount('')
    setCategory('')

    alert('Expense Added Successfully')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto bg-white/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-soft"
    >
      
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
        Add New Expense
      </h1>

      <div className="space-y-4 sm:space-y-5">
        
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
        />

        <button
          onClick={handleAdd}
          className="w-full bg-primary text-white py-3 sm:py-4 rounded-xl sm:rounded-2xl text-base sm:text-lg font-semibold hover:scale-[1.02] active:scale-[0.98] transition"
        >
          Add Expense
        </button>

      </div>
    </motion.div>
  )
}

export default AddExpense