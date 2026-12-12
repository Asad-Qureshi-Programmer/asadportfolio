'use client'

import { cn } from '@/lib/utils'

export default function SpotlightCard({ className, children, ...props }) {
  function handlePointerMove(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn(
        'spotlight rounded-3xl border border-line bg-surface transition-colors duration-500 hover:border-accent/40',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
