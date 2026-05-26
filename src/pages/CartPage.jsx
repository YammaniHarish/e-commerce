import { useMemo } from 'react'
import { useCart } from '../context/CartContext.jsx'
import CartItem from '../components/CartItem.jsx'
import { Link } from 'react-router-dom'

export default function CartPage() {
  const { items, subtotal, shipping, total, updateQuantity, removeFromCart } = useCart()

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  return (
    <main className="space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <section className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Cart</p>
        <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Your order summary</h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600">Adjust quantities, remove items, and review the total before you checkout.</p>
      </section>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-xl font-semibold text-slate-900">Your cart is empty</p>
          <p className="mt-3 text-slate-600">Browse products and add a few items to continue.</p>
          <Link to="/products" className="mt-6 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 xl:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-6">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdate={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
              <p className="text-sm text-slate-600">{itemCount} items in your cart</p>
            </div>
            <div className="space-y-3 rounded-3xl bg-slate-50 p-5">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="border-t border-slate-200 pt-4 text-base font-semibold text-slate-900 flex justify-between">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button type="button" className="w-full rounded-3xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  )
}
