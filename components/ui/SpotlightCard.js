'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

const MOBILE_BREAKPOINT = 768

function isMobileViewport() {
  return typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT
}

export default function SpotlightCard({
  automatic = false,
  className,
  children,
  ...props
}) {
  const cardRef = useRef(null)

  function setCoords(x, y) {
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--spot-x', `${x.toFixed(1)}px`)
    el.style.setProperty('--spot-y', `${y.toFixed(1)}px`)
  }

  function handlePointerMove(event) {
    if (automatic && isMobileViewport()) return
    const bounds = event.currentTarget.getBoundingClientRect()
    setCoords(event.clientX - bounds.left, event.clientY - bounds.top)
  }

  useEffect(() => {
    if (!automatic) return

    const el = cardRef.current
    if (!el) return

    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    let rafId = 0
    let isVisible = false
    let currentX = 0
    let currentY = 0
    let targetX = 0
    let targetY = 0
    let nextTargetAt = 0
    let initialized = false

    function pickNewTarget(width, height, now) {
      const padX = width * 0.15
      const padY = height * 0.15
      targetX = padX + Math.random() * Math.max(0, width - padX * 2)
      targetY = padY + Math.random() * Math.max(0, height - padY * 2)
      nextTargetAt = now + 1400 + Math.random() * 1200
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    function tick(now) {
      if (!isMobileViewport() || reducedMotionMq.matches || !isVisible) {
        rafId = 0
        return
      }

      const { width, height } = el.getBoundingClientRect()
      if (width > 0 && height > 0) {
        if (!initialized) {
          currentX = width * 0.5
          currentY = height * 0.5
          pickNewTarget(width, height, now)
          initialized = true
        } else if (now >= nextTargetAt) {
          pickNewTarget(width, height, now)
        }

        const ease = 0.025
        currentX += (targetX - currentX) * ease
        currentY += (targetY - currentY) * ease
        setCoords(currentX, currentY)
      }

      rafId = requestAnimationFrame(tick)
    }

    function sync() {
      stop()
      if (isMobileViewport() && !reducedMotionMq.matches && isVisible) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        sync()
      },
      { threshold: 0.05 },
    )

    observer.observe(el)
    window.addEventListener('resize', sync, { passive: true })
    reducedMotionMq.addEventListener('change', sync)

    return () => {
      stop()
      observer.disconnect()
      window.removeEventListener('resize', sync)
      reducedMotionMq.removeEventListener('change', sync)
    }
  }, [automatic])

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn(
        'spotlight rounded-3xl border border-line bg-surface transition-colors duration-500 hover:border-accent/40',
        automatic && 'spotlight-auto',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}