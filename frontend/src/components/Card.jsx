export default function Card({ className = '', children }) {
  return <div className={`card p-6 ${className}`}>{children}</div>
}
