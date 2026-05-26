import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex h-72 items-center justify-center bg-slate-50 p-6">
        <img src={product.image} alt={product.title} className="h-full w-auto object-contain" />
      </div>
      <div className="space-y-3 p-5">
        <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{product.category}</div>
        <h3 className="min-h-[3rem] text-sm font-semibold leading-6 text-slate-900">{product.title}</h3>
        <div className="flex items-center justify-between gap-4">
          <span className="text-lg font-semibold text-slate-900">${product.price.toFixed(2)}</span>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}
