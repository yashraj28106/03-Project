import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const Navbar = () => {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Add Expense', path: '/add' },
    { name: 'History', path: '/history' },
  ]

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full max-w-6xl mx-auto bg-white/70 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-soft p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0"
    >
      
      {/* Logo */}
      <h1 className="text-xl sm:text-2xl font-bold text-primary">
        ExpenseTracker
      </h1>

      {/* Links */}
      <div className="flex flex-wrap justify-center sm:justify-end gap-2 sm:gap-4 w-full sm:w-auto">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `px-3 sm:px-4 py-2 rounded-xl transition-all duration-300 font-medium text-sm sm:text-base ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-gray-700 hover:bg-purple-100'
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </motion.nav>
  )
}

export default Navbar