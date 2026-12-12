import Image from 'next/image'
import { Check } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { ButtonLink } from '@/components/ui/Button'
import { freelanceProjects } from '@/data/freelance'

export default function Freelance() {
  return (
    <Section id="freelance">
      <SectionHeader sectionId="freelance" eyebrow="Client work" title="Websites I have built for clients.">
        Every site is designed for the people who will use it, from a parent on their phone to the team behind the business.
      </SectionHeader>

      <div className="mt-14 flex flex-col gap-4">
        {freelanceProjects.map((project) => (
          <SpotlightCard key={project.title} className="grid overflow-hidden lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={1440}
              height={900}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="h-full w-full object-cover object-top"
            />

            <div className="flex flex-col gap-6 p-8 md:p-12">
              <p className="text-sm font-medium text-accent">{project.type}</p>
              <h3 className="font-display text-3xl font-semibold tracking-tight">{project.title}</h3>
              <p className="text-lg leading-relaxed text-muted">{project.summary}</p>

              <ul className="flex flex-col gap-3">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-canvas">
                      <Check aria-hidden="true" className="size-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <ButtonLink href={project.live} external variant="primary" arrow>
                  Visit the website
                </ButtonLink>
                <ButtonLink href="/#contact" variant="outline">
                  Start a project like this
                </ButtonLink>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </Section>
  )
}
