import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import SpotlightCard from '@/components/ui/SpotlightCard'
import TechChip from '@/components/ui/TechChip'
import { ButtonLink } from '@/components/ui/Button'

export default function CaseStudy({ project }) {
  return (
    <article className="mx-auto w-full max-w-7xl px-6 pt-10 pb-24 md:px-10 md:pt-16">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to projects
      </Link>

      <header className="mt-10 flex flex-col gap-6">
        <p className="text-sm font-medium text-accent">{project.type}</p>
        <h1 className="font-display text-[clamp(3.5rem,12vw,9rem)] leading-[0.9] font-semibold tracking-tight">
          {project.title}
        </h1>
        <p className="max-w-2xl text-xl leading-relaxed text-muted md:text-2xl">{project.tagline}</p>
      </header>

      <Image
        src={project.image}
        alt={project.imageAlt}
        width={1440}
        height={900}
        priority
        sizes="(min-width: 1280px) 1184px, 100vw"
        className="mt-14 h-auto w-full rounded-3xl border border-line"
      />

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <SpotlightCard className="flex flex-col gap-5 p-8 lg:col-span-2">
          <h2 className="font-display text-xl font-semibold">Overview</h2>
          <p className="text-lg leading-relaxed text-muted">{project.overview}</p>
        </SpotlightCard>

        <SpotlightCard className="flex flex-col gap-6 p-8">
          <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-4 text-base">
            <dt className="text-muted">Type</dt>
            <dd>{project.type}</dd>
            <dt className="text-muted">Role</dt>
            <dd>{project.role}</dd>
          </dl>
          <ul aria-label="Stack" className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech}>
                <TechChip name={tech} />
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </div>

      <section aria-labelledby="highlights-title" className="mt-14 flex flex-col gap-6">
        <h2 id="highlights-title" className="font-display text-2xl font-semibold">
          What I built
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {project.highlights.map((highlight, index) => (
            <li key={highlight} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6">
              <span className="font-display text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
              <p className="text-lg leading-relaxed">{highlight}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-14 flex flex-wrap gap-3">
        <ButtonLink href={project.live} external variant="primary" arrow>
          Visit the live site
        </ButtonLink>
        <ButtonLink href={project.repo} external variant="outline">
          Source code
        </ButtonLink>
      </div>
    </article>
  )
}
