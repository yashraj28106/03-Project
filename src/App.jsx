import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import AddExpense from './pages/AddExpense'
import History from './pages/History'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddExpense />} />
        <Route path="/history" element={<History />} />

        {/* Optional: 404 fallback route */}
        <Route
          path="*"
          element={
            <div className="text-center mt-10 text-gray-500">
              Page Not Found
            </div>
          }
        />
      </Routes>
    </Layout>
  )
}

export default App