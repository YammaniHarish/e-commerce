import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchHomeProducts() {
      setLoading(true)
      try {
        const response = await fetch('https://fakestoreapi.com/products')
        if (!response.ok) {
          throw new Error('API request failed')
        }
        const data = await response.json()
        setProducts(data.slice(0, 4))
      } catch (err) {
        setError(err.message || 'Unexpected error')
      } finally {
        setLoading(false)
      }
    }
    fetchHomeProducts()
  }, [])

  return (
    <main className="space-y-16 px-4 py-8 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="max-w-2xl space-y-6">
          <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold uppercase tracking-[0.4em] text-white">Modern shopping</span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Shop the latest products with a fast checkout experience.</h1>
          <p className="max-w-xl text-base leading-8 text-slate-600">Browse real products powered by Fake Store API, filter by category and sort by price instantly. Your cart stays saved in local storage.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/products" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
              Browse products
            </Link>
            <Link to="/cart" className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
              View cart
            </Link>
          </div>
        </div>
        <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-2xl sm:p-10">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Featured design picks</h2>
            <p className="text-slate-300">Curated product cards, category search and a modern mini-cart interaction for responsive commerce flows.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-800 p-5">Quality products, instantly accessible.</div>
              <div className="rounded-3xl bg-slate-800 p-5">Responsive design across mobile and desktop.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Featured products</p>
            <h2 className="text-2xl font-semibold text-slate-900">Discover trending items</h2>
          </div>
          <Link to="/products" className="text-sm font-semibold text-slate-900 transition hover:text-slate-700">See all products →</Link>
        </div>
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
