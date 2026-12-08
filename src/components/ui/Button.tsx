import { Link } from 'react-router'
import type { ReactNode } from 'react'
import { ArrowRight } from './Icons'

type Variant = 'primary' | 'outline-light' | 'outline-dark' | 'dark' | 'text'

const styles: Record<Variant, string> = {
  primary: 'bg-sky text-ink hover:bg-[#A6D8FC] shadow-[0_0_0_0_rgba(124,196,250,0)] hover:shadow-[0_10px_40px_-10px_rgba(124,196,250,0.6)]',
  'outline-light': 'border border-white/25 text-white hover:border-white hover:bg-white hover:text-ink',
  'outline-dark': 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white',
  dark: 'bg-ink text-white hover:bg-night',
  text: 'px-0! py-0! h-auto! text-current underline-offset-[6px] hover:underline decoration-sky decoration-2',
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  arrow = true,
  className = '',
  size = 'md',
}: {
  to: string
  children: ReactNode
  variant?: Variant
  arrow?: boolean
  className?: string
  size?: 'md' | 'lg'
}) {
  const sizing = size === 'lg' ? 'h-14 px-8 text-[0.9375rem]' : 'h-12 px-6 text-sm'
  return (
    <Link
      to={to}
      className={`group inline-flex items-center justify-center gap-3 rounded-full font-semibold tracking-[0.01em] transition-all duration-300 ${sizing} ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </Link>
  )
}
