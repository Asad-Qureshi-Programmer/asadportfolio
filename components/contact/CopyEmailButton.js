'use client'

import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { buttonClasses } from '@/components/ui/Button'

export default function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return

    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const Icon = copied ? Check : Copy

  return (
    <button type="button" onClick={handleCopy} className={buttonClasses({ variant: 'primary' })}>
      <Icon aria-hidden="true" className="size-4" />
      <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
    </button>
  )
}
