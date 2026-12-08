// Divisor ornamental: linhas finas com um losango no centro.
export default function Flourish({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 text-ouro ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-linear-to-r from-transparent to-ouro" />
      <span className="h-1.5 w-1.5 rotate-45 bg-ouro" />
      <span className="h-2.5 w-2.5 rotate-45 border border-ouro" />
      <span className="h-1.5 w-1.5 rotate-45 bg-ouro" />
      <span className="h-px w-28 bg-linear-to-r from-ouro to-transparent" />
    </div>
  )
}
