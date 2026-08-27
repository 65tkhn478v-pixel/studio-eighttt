export function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-baseline gap-2 font-display ${className}`}>
      <span className="text-bone">STUDIO</span>
      <span className="chrome-text text-[1.15em] font-extrabold">EIGHT</span>
    </span>
  )
}
