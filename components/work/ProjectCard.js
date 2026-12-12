import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import SpotlightCard from '@/components/ui/SpotlightCard'
import TechChip from '@/components/ui/TechChip'
import { cn } from '@/lib/utils'

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-fg"
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

export default function ProjectCard({ project, className }) {
  return (
    <SpotlightCard className={cn('flex flex-col overflow-hidden', className)}>
      <Image
        src={project.image}
        alt={project.imageAlt}
        width={1440}
        height={900}
        sizes="(min-width: 1024px) 46vw, (min-width: 640px) 60vw, 85vw"
        className="aspect-[16/10] w-full object-cover object-top"
      />

      <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
        <p className="text-sm font-medium text-accent">{project.type}</p>
        <h3 className="font-display text-3xl font-semibold tracking-tight">{project.title}</h3>
        <p className="leading-relaxed text-muted">{project.tagline}</p>

        {project.stack.length > 0 && (
          <ul aria-label={`${project.title} stack`} className="flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((tech) => (
              <li key={tech}>
                <TechChip name={tech} />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-6 pt-2">
          {project.caseStudy ? (
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-fg"
            >
              Read the case study
            </Link>
          ) : (
            <ExternalLink href={project.live}>Visit the site</ExternalLink>
          )}
          {project.repo && <ExternalLink href={project.repo}>Source code</ExternalLink>}
        </div>
      </div>
    </SpotlightCard>
  )
}
