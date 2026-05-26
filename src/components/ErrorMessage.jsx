export default function ErrorMessage({ message }) {
  return (
    <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
      <p className="font-semibold">Unable to load products.</p>
      <p>{message}</p>
    </div>
  )
}
