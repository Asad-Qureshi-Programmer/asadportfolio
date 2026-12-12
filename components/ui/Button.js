import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const variants = {
  primary: 'bg-accent text-canvas hover:bg-fg',
  outline: 'border border-line text-fg hover:border-accent hover:text-accent',
  ghost: 'bg-raised text-fg hover:bg-line',
}

export function buttonClasses({ variant = 'primary', className } = {}) {
  return cn(
    'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 active:scale-[0.98]',
    variants[variant],
    className,
  )
}

export function ButtonLink({ href, variant, arrow = false, external = false, className, children, ...props }) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <Link href={href} className={buttonClasses({ variant, className })} {...externalProps} {...props}>
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Link>
  )
}
