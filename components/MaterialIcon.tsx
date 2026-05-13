export function MaterialIcon({ name, className = '' }: { name: string; className?: string }) {
  return <span aria-hidden className={`material-symbol ${className}`}>{name}</span>
}
