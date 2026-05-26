import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

const sortOptions = [
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'title-asc', label: 'Title: A–Z' },
  { value: 'title-desc', label: 'Title: Z–A' },
]

export default function Products() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('price-asc')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch('https://fakestoreapi.com/products'),
          fetch('https://fakestoreapi.com/products/categories'),
        ])
        if (!productsRes.ok || !categoriesRes.ok) {
          throw new Error('Failed to fetch product data')
        }
        const productsData = await productsRes.json()
        const categoriesData = await categoriesRes.json()
        setProducts(productsData)
        setCategories(categoriesData)
      } catch (err) {
        setError(err.message || 'Unexpected error')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    let filtered = products

    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase()
      filtered = filtered.filter((product) => product.title.toLowerCase().includes(term))
    }

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) => selectedCategories.includes(product.category))
    }

    return filtered.slice().sort((a, b) => {
      if (sortBy === 'price-asc') {
        return a.price - b.price
      }
      if (sortBy === 'price-desc') {
        return b.price - a.price
      }
      if (sortBy === 'title-asc') {
        return a.title.localeCompare(b.title)
      }
      if (sortBy === 'title-desc') {
        return b.title.localeCompare(a.title)
      }
      return 0
    })
  }, [products, selectedCategories, searchTerm, sortBy])

  const toggleCategory = (category) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((entry) => entry !== category)
        : [...current, category],
    )
  }

  return (
    <main className="space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <section className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Products</p>
        <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Browse the store</h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600">Search by title, filter by category and sort products instantly without reloading.</p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Search</h2>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
              placeholder="Search products"
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <label key={category} className="flex cursor-pointer items-center gap-3 rounded-3xl border border-slate-200 px-4 py-3 text-sm transition hover:border-slate-900">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => toggleCategory(category)}
                    className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                  />
                  <span className="capitalize text-slate-700">{category}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">Sort</h3>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </aside>

        <section className="space-y-6">
          {loading ? (
            <Loader />
          ) : error ? (
            <ErrorMessage message={error} />
          ) : (
            <div>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-500">Showing {filteredProducts.length} products</p>
                <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
                  {selectedCategories.length > 0
                    ? `${selectedCategories.length} category filter${selectedCategories.length > 1 ? 's' : ''}`
                    : 'No category filters'}
                </div>
              </div>
              {filteredProducts.length === 0 ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-500">No products match your filters.</div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </section>
    </main>
  )
}
