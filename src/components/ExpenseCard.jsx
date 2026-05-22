import { motion } from 'framer-motion'

const ExpenseCard = ({ expense, onDelete }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="w-full bg-white/80 backdrop-blur-lg rounded-3xl p-5 sm:p-6 shadow-soft border border-white/50"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* LEFT SIDE */}
        <div className="min-w-0">
          <h2 className="text-lg sm:text-xl font-semibold break-words">
            {expense.title}
          </h2>
          
          <p className="text-gray-500 mt-1 text-sm sm:text-base">
            {expense.category}
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col sm:items-end gap-3 sm:gap-2 w-full sm:w-auto">
          
          <p className="text-xl sm:text-2xl font-bold text-primary break-words">
            ₹{expense.amount}
          </p>

          <button
            onClick={() => onDelete(expense.id)}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-red-500 text-white hover:scale-105 active:scale-95 transition"
          >
            Delete
          </button>

        </div>
      </div>
    </motion.div>
  )
}

export default ExpenseCard