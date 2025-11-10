export default function Input({ label, error, ...props }) {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm text-slate-600">{label}</label>}
      <input className="input" {...props} />
      {error && <p className="text-xs text-rose-600">{error}</p>}
    </div>
  )
}
