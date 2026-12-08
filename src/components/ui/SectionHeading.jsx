import Flourish from './Flourish'

export default function SectionHeading({ numeral, kicker, title, id, children }) {
  return (
    <header className="mb-12 max-w-3xl md:mb-16">
      <div className="flex items-center gap-4">
        <span className="grid h-12 min-w-12 flex-none place-items-center rounded-full border border-ouro px-2 font-display text-base text-ouro">
          {numeral}
        </span>
        <span className="font-script text-3xl text-ouro-claro md:text-4xl">{kicker}</span>
      </div>
      <h2 id={id} className="mt-5 text-4xl leading-[1.12] text-balance md:text-5xl lg:text-6xl">
        {title}
      </h2>
      <Flourish className="mt-6" />
      {children && <p className="mt-6 max-w-2xl text-xl text-suave">{children}</p>}
    </header>
  )
}
