import type { ReactNode } from 'react'

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'left',
  as: Tag = 'h2',
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`} data-reveal>
      {eyebrow && <p className={`eyebrow mb-6 ${dark ? 'text-white/60' : 'text-grey-ink'}`}>{eyebrow}</p>}
      <Tag className={`text-display font-bold leading-[1.02] ${dark ? 'text-white' : 'text-ink'}`}>{title}</Tag>
      {intro && (
        <div className={`mt-6 text-lg leading-relaxed sm:text-xl ${dark ? 'text-white/65' : 'text-grey-ink'}`}>{intro}</div>
      )}
    </div>
  )
}
