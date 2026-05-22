import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ExpenseCard from '../components/ExpenseCard'
import { getExpenses, saveExpenses } from '../utils'

const History = () => {
  const [expenses, setExpenses] = useState([])

  useEffect(() => {
    setExpenses(getExpenses())
  }, [])

  const handleDelete = (id) => {
    const updated = expenses.filter((item) => item.id !== id)
    setExpenses(updated)
    saveExpenses(updated)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full"
    >
      
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
        Expense History
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <AnimatePresence>
          {expenses.map((expense) => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onDelete={handleDelete}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* EMPTY STATE */}
      {expenses.length === 0 && (
        <div className="w-full bg-white/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center shadow-soft">
          <p className="text-gray-500 text-base sm:text-lg">
            No expenses added yet.
          </p>
        </div>
      )}

    </motion.div>
  )
}

export default History