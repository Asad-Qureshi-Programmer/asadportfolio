import { ArrowUpRight } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import SpotlightCard from '@/components/ui/SpotlightCard'
import TechChip from '@/components/ui/TechChip'
import { ButtonLink } from '@/components/ui/Button'
import { githubUrl, repositories } from '@/data/repos'

function RepoLink({ href, children, className }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-fg ${className ?? ''}`}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

export default function GitHubRepos() {
  return (
    <Section id="github">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader sectionId="github" eyebrow="GitHub" title="More of my code, in the open.">
            Public repositories from college, internships and hackathons.
          </SectionHeader>
          <ButtonLink href={githubUrl} external variant="outline" arrow className="shrink-0">
            View all on GitHub
          </ButtonLink>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repositories.map((repository) => (
            <li key={repository.name}>
              <SpotlightCard className="flex h-full flex-col gap-5 p-7">
                <h3 className="font-display text-lg leading-snug font-semibold break-all">{repository.name}</h3>
                <p className="leading-relaxed text-muted">{repository.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
                  <TechChip name={repository.language} />
                  <RepoLink href={repository.repo}>Repository</RepoLink>
                  {repository.live && <RepoLink href={repository.live}>Live site</RepoLink>}
                </div>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
