export default function CartItem({ item, onUpdate, onRemove }) {
  return (
    <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 md:grid-cols-[120px_1fr_auto]">
      <img src={item.image} alt={item.title} className="h-28 w-full max-w-[120px] rounded-3xl object-contain" />
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-slate-900">{item.title}</h3>
          <p className="mt-1 text-sm text-slate-500">${item.price.toFixed(2)} each</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100">
            <button
              type="button"
              onClick={() => onUpdate(item.id, item.quantity - 1)}
              className="h-10 w-10 text-lg leading-none text-slate-700 transition hover:bg-slate-200"
            >
              −
            </button>
            <span className="min-w-[2rem] text-center text-sm font-semibold text-slate-900">{item.quantity}</span>
            <button
              type="button"
              onClick={() => onUpdate(item.id, item.quantity + 1)}
              className="h-10 w-10 text-lg leading-none text-slate-700 transition hover:bg-slate-200"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="text-sm font-semibold text-slate-600 transition hover:text-slate-900"
          >
            Remove
          </button>
        </div>
      </div>
      <div className="flex items-end justify-between gap-4 text-right">
        <p className="text-sm text-slate-500">Subtotal</p>
        <p className="text-lg font-semibold text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
      </div>
    </div>
  )
}
