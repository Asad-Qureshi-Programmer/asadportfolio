import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import ProjectCard from '@/components/work/ProjectCard'
import GitHubRepos from '@/components/home/GitHubRepos'
import { projects } from '@/data/projects'

export const metadata = {
  title: 'Projects',
  description: 'Web projects and GitHub repositories by Asad Qureshi, including WebL, Keepit and more.',
}

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-col">
        <Section id="all-projects">
          <div className="flex flex-col gap-12">
            <SectionHeader sectionId="all-projects" eyebrow="Projects" title="Everything I have built.">
              Open a case study for the full story, or visit a live site to try it yourself.
            </SectionHeader>

            <ul className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <li key={project.slug} className="flex">
                  <ProjectCard project={project} className="w-full" />
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <GitHubRepos />
      </main>
      <SiteFooter />
    </>
  )
}
