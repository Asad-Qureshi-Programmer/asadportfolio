import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import { ButtonLink } from '@/components/ui/Button'
import Experience from '@/components/home/Experience'
import Capabilities from '@/components/home/Capabilities'
import { profile } from '@/data/profile'

export const metadata = {
  title: 'About',
  description: profile.description,
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-col">
        <Section id="about">
          <div className="flex flex-col gap-10">
            <SectionHeader sectionId="about" eyebrow="About" title="Hi, I am Asad.">
              {profile.headline}
            </SectionHeader>
            <div>
              <ButtonLink href={profile.resumeHref} external variant="outline" arrow>
                View resume
              </ButtonLink>
            </div>
          </div>
        </Section>

        <Experience />
        <Capabilities />
      </main>
      <SiteFooter />
    </>
  )
}
