import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function MiniCart({ open, onClose }) {
  const { items, subtotal, cartCount } = useCart()

  return (
    <div className={`absolute right-0 top-full mt-3 w-[360px] rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl transition duration-200 ${open ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-95'}`}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Cart</h2>
        <button type="button" onClick={onClose} className="text-slate-500 transition hover:text-slate-900">Close</button>
      </div>
      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
          Your cart is empty.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3 rounded-3xl border border-slate-200 p-3">
                <img src={item.image} alt={item.title} className="h-16 w-16 rounded-2xl object-contain" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-500">Qty {item.quantity}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-slate-100 p-4 text-sm text-slate-700">
            <div className="flex justify-between">
              <span>Items</span>
              <span>{cartCount}</span>
            </div>
            <div className="mt-2 flex justify-between font-semibold text-slate-900">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>
          <div className="space-y-3">
            <Link
              to="/cart"
              onClick={onClose}
              className="block rounded-3xl border border-slate-900 bg-white px-4 py-3 text-center font-semibold text-slate-900 transition hover:bg-slate-50"
            >
              View Cart
            </Link>
            <button
              type="button"
              disabled={items.length === 0}
              className="w-full rounded-3xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 hover:bg-slate-700"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
