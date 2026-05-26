import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4 py-12 text-center sm:px-6 lg:px-8">
      <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <h1 className="text-4xl font-semibold text-slate-900">404</h1>
        <p className="text-slate-600">Page not found. Return to the shop or home page.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">Home</Link>
          <Link to="/products" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">Products</Link>
        </div>
      </div>
    </main>
  )
}
