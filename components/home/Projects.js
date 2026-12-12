import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import { ButtonLink } from '@/components/ui/Button'
import ProjectSlider from '@/components/work/ProjectSlider'
import ProjectCard from '@/components/work/ProjectCard'
import { projects } from '@/data/projects'

const SLIDE_CLASSES = 'w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[46%]'

export default function Projects() {
  return (
    <Section id="projects">
      <div className="flex flex-col gap-12">
        <SectionHeader sectionId="projects" eyebrow="Projects" title="Things I have built.">
          A few projects from my work. Open a case study to see how each one was made, or visit the live site.
        </SectionHeader>

        <ProjectSlider>
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} className={SLIDE_CLASSES} />
          ))}
        </ProjectSlider>

        <div>
          <ButtonLink href="/projects" variant="outline" arrow>
            See all projects
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
