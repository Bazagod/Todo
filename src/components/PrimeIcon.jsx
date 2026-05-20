export default function PrimeIcon({ name, className = '', spin = false }) {
  return (
    <i
      className={`pi pi-${name}${spin ? ' pi-spin' : ''} ${className}`.trim()}
      aria-hidden={true}
    />
  )
}
