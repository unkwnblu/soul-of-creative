'use client'

interface MarqueeProps {
  items: string[]
  reverse?: boolean
  className?: string
}

export function Marquee({ items, reverse = false, className = '' }: MarqueeProps) {
  const doubled = [...items, ...items]

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`flex whitespace-nowrap ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-4 px-6 text-xs uppercase tracking-[0.25em] font-medium shrink-0"
          >
            {item}
            <span className="text-blood">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
