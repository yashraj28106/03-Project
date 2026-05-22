import Navbar from './Navbar'

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden px-4 py-5 sm:px-6 md:px-10 bg-gray-50">
      
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto mt-6 sm:mt-8">
        {children}
      </main>

    </div>
  )
}

export default Layout