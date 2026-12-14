'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

export default function MobileMenu({ items, linkClassName }) {
  const detailsRef = useRef(null)

  useEffect(() => {
    function handlePointerDown(event) {
      const el = detailsRef.current
      if (!el || !el.open) return
      if (!el.contains(event.target)) {
        el.open = false
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape' && detailsRef.current?.open) {
        detailsRef.current.open = false
      }
    }

    function handleHeaderClick(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const anchor = event.target.closest('header a[href*="#"]')
      if (!anchor) return

      const url = new URL(anchor.href, window.location.origin)
      if (url.origin !== window.location.origin) return
      if (window.location.pathname !== '/' || url.pathname !== '/') return

      const hash = url.hash.slice(1)
      if (!hash) return

      const target = document.getElementById(hash)
      if (!target) return

      event.preventDefault()
      event.stopPropagation()

      // Keep URL clean without fighting same-hash browser quirks
      window.history.replaceState(null, '', `/#${hash}`)

      // Respects html { scroll-behavior: smooth; scroll-padding-top: 7rem; }
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('click', handleHeaderClick, true)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('click', handleHeaderClick, true)
    }
  }, [])

  function closeMenu() {
    if (detailsRef.current) {
      detailsRef.current.open = false
    }
  }

  return (
    <details ref={detailsRef} className="group relative md:hidden">
      <summary className="flex cursor-pointer list-none items-center rounded-full border border-white/15 bg-white/8 px-3.5 py-2 text-sm transition-colors hover:bg-white/15 [&::-webkit-details-marker]:hidden">
        Menu
      </summary>
      <nav
        aria-label="Mobile"
        className="absolute top-12 right-0 flex w-44 flex-col gap-1 rounded-2xl border border-white/12 bg-surface/85 p-2 shadow-xl shadow-black/40 backdrop-blur-2xl"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={closeMenu}
            className={linkClassName}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </details>
  )
}