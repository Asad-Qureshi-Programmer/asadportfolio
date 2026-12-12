import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import SpotlightCard from '@/components/ui/SpotlightCard'
import Education from '@/components/home/Education'
import { experience } from '@/data/experience'

export default function Experience() {
  return (
    <Section id="experience">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-10 lg:col-span-2">
          <SectionHeader sectionId="experience" eyebrow="Experience" title="Where I have shipped." />

          {experience.map((job) => (
            <SpotlightCard key={`${job.company}-${job.role}`} className="flex flex-col gap-8 p-6 md:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{job.role}</h3>
                  <p className="text-muted">
                    {job.company} · {job.type}
                  </p>
                </div>
                <p className="rounded-full bg-raised px-4 py-1.5 text-sm text-muted">{job.period}</p>
              </div>

              <ul className="grid gap-3 md:grid-cols-2">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-4 rounded-2xl border border-line bg-raised p-5 leading-relaxed">
                    <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>

        <div className="lg:pt-32">
          <Education />
        </div>
      </div>
    </Section>
  )
}
