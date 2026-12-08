// Selo de cera com o monograma "LP".
export default function Seal({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" className="fill-sangue" />
      <circle cx="32" cy="32" r="26" fill="none" strokeWidth="1.2" strokeDasharray="2 3" className="stroke-ouro-claro" />
      <circle cx="32" cy="32" r="21" fill="none" strokeWidth="1" className="stroke-ouro" />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fontSize="20"
        fontWeight="700"
        className="fill-ouro-claro"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        LP
      </text>
    </svg>
  )
}
