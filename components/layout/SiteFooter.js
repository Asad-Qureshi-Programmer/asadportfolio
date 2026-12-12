import { profile } from '@/data/profile'

export default function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="mx-auto w-full max-w-7xl px-6 pb-10 md:px-10">
      <div className="flex flex-col gap-6 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {profile.name}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-6">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-fg">
            Email
          </a>
          <a href="#top" className="transition-colors hover:text-fg">
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  )
}
