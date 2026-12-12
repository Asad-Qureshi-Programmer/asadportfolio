'use client'

import { useEffect, useState } from 'react'

export default function RotatingWords({ words, interval = 2600 }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % words.length)
    }, interval)

    return () => clearInterval(timer)
  }, [words.length, interval])

  return (
    <span className="inline-grid text-accent">
      {words.map((word, index) => {
        const isActive = index === activeIndex

        return (
          <span
            key={word}
            aria-hidden={!isActive}
            className={`col-start-1 row-start-1 ${isActive ? 'word-enter' : 'invisible'}`}
          >
            {word}
          </span>
        )
      })}
    </span>
  )
}
