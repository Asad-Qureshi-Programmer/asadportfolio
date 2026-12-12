import { notFound } from 'next/navigation'
import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import CaseStudy from '@/components/work/CaseStudy'
import { caseStudies, getCaseStudy } from '@/data/projects'

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = getCaseStudy(slug)

  if (!project) return {}

  return {
    title: project.title,
    description: project.tagline,
  }
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const project = getCaseStudy(slug)

  if (!project) notFound()

  return (
    <>
      <SiteHeader />
      <main id="main">
        <CaseStudy project={project} />
      </main>
      <SiteFooter />
    </>
  )
}
