'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { buttonClasses } from '@/components/ui/Button'

const CARD_GAP_PX = 16

export default function ProjectSlider({ children }) {
  const trackRef = useRef(null)

  function scrollByCard(direction) {
    const track = trackRef.current
    if (!track) return

    const firstCard = track.firstElementChild
    const step = firstCard ? firstCard.offsetWidth + CARD_GAP_PX : track.clientWidth * 0.8

    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end gap-3">
        <button
          type="button"
          aria-label="Previous project"
          onClick={() => scrollByCard(-1)}
          className={buttonClasses({ variant: 'outline', className: 'size-12 p-0' })}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Next project"
          onClick={() => scrollByCard(1)}
          className={buttonClasses({ variant: 'outline', className: 'size-12 p-0' })}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label="Projects"
        tabIndex={0}
        className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:-mx-10 md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </div>
  )
}
