const base =
  'inline-flex items-center justify-center gap-2 rounded-sm border px-6 py-3 font-titulo text-sm font-semibold tracking-[0.12em] uppercase transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50'

const variants = {
  gold: 'border-ouro bg-ouro text-sobre-ouro hover:border-ouro-claro hover:bg-ouro-claro',
  outline: 'border-ouro text-ouro-claro hover:bg-ouro/15',
  ghost: 'border-borda text-tinta hover:border-ouro hover:text-ouro-claro',
}

const sizes = {
  md: '',
  sm: 'px-4 py-2 text-xs',
}

// Uso: <Button href="#id"> | <Button href="https://..." external> | <Button onClick={...}>
export default function Button({ variant = 'gold', size = 'md', href, external, className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    const extra = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={classes} {...extra} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
