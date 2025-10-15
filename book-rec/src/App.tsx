import { Outlet, Link } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="font-semibold text-xl tracking-tight">NovelNook</Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/" className="hover:text-gray-900 text-gray-600">Home</Link>
            <Link to="/wishlist" className="hover:text-gray-900 text-gray-600">Wishlist</Link>
            <Link to="/cart" className="hover:text-gray-900 text-gray-600">Cart</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-sm text-gray-500">
          © {new Date().getFullYear()} NovelNook. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
