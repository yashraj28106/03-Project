import { motion } from 'framer-motion'
import { getExpenses } from '../utils'

const Home = () => {
  const expenses = getExpenses()

  const totalExpenses = expenses.reduce(
    (acc, item) => acc + Number(item.amount),
    0
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
    >
      
      {/* Total Expenses */}
      <div className="bg-white/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-soft">
        <p className="text-gray-500 text-sm sm:text-lg">
          Total Expenses
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold mt-3 sm:mt-4 text-primary break-words">
          ₹{totalExpenses}
        </h1>
      </div>

      {/* Total Transactions */}
      <div className="bg-white/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-soft">
        <p className="text-gray-500 text-sm sm:text-lg">
          Total Transactions
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold mt-3 sm:mt-4 text-primary">
          {expenses.length}
        </h1>
      </div>

    </motion.div>
  )
}

export default Home