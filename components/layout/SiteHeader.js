import Link from 'next/link'
import { navigation } from '@/data/navigation'
import { profile } from '@/data/profile'
import { ButtonLink } from '@/components/ui/Button'
import MobileMenu from '@/components/layout/MobileMenu'

const navLinkClasses =
  'whitespace-nowrap rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-white/10 hover:text-fg'

export default function SiteHeader() {
  return (
    <header className="sticky top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-5xl md:w-[calc(100%-5rem)]">
      <div className="flex items-center justify-between gap-4 rounded-full border border-white/12 bg-surface/65 py-2 pr-2 pl-3 shadow-lg shadow-black/25 ring-1 ring-inset ring-white/8 backdrop-blur-2xl supports-[backdrop-filter]:bg-surface/55">
        <Link href="/#top" className="flex shrink-0 items-center gap-3 font-display text-sm font-semibold">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-accent font-display text-sm text-canvas"
          >
            {profile.shortName}
          </span>
          <span className="sr-only whitespace-nowrap xl:not-sr-only">{profile.name}</span>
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

          <ButtonLink
            href="/#contact"
            className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent/50 hover:bg-white/15"
          >
            Let&apos;s talk
          </ButtonLink>

          <MobileMenu items={navigation} linkClassName={navLinkClasses} />
        </div>
      </div>
    </header>
  )
}