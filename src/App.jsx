import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import CartPage from './pages/CartPage.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 text-slate-900">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <footer className="border-t border-slate-200 bg-white py-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
              <p>© 2026</p>
              <div className="flex flex-wrap gap-4">
                <a href="https://fakestoreapi.com/" target="_blank" rel="noreferrer" className="transition hover:text-slate-900">
                  Trend Tracker
                </a>
                <a href="https://vitejs.dev/" target="_blank" rel="noreferrer" className="transition hover:text-slate-900">
                  Vite
                </a>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </CartProvider>
  )
}

export default App
