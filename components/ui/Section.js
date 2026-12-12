import { cn } from '@/lib/utils'

export default function Section({ id, className, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('reveal mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28', className)}
    >
      {children}
    </section>
  )
}
