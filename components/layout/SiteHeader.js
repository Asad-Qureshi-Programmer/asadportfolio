import Link from 'next/link'
import { navigation } from '@/data/navigation'
import { profile } from '@/data/profile'
import { ButtonLink } from '@/components/ui/Button'

const navLinkClasses =
  'whitespace-nowrap rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-raised hover:text-fg'

export default function SiteHeader() {
  return (
    <header className="sticky top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-5xl md:w-[calc(100%-5rem)]">
      <div className="flex items-center justify-between gap-4 rounded-full border border-line bg-canvas/80 py-2 pr-2 pl-3 backdrop-blur-xl">
        <Link href="/" className="flex shrink-0 items-center gap-3 font-display text-sm font-semibold">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-accent font-display text-sm text-canvas"
          >
            {profile.shortName}
          </span>
          <span className="sr-only xl:not-sr-only whitespace-nowrap">{profile.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkClasses}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ButtonLink href={profile.resumeHref} external variant="primary" className="px-4 py-2">
            Resume
          </ButtonLink>

          <details className="group relative md:hidden">
            <summary className="flex cursor-pointer list-none items-center rounded-full border border-line px-4 py-2 text-sm [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute top-12 right-0 flex w-44 flex-col gap-1 rounded-2xl border border-line bg-surface p-2"
            >
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className={navLinkClasses}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
