import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import Hero from '@/components/home/Hero'
import Marquee from '@/components/home/Marquee'
import Projects from '@/components/home/Projects'
import Freelance from '@/components/home/Freelance'
import Experience from '@/components/home/Experience'
import Capabilities from '@/components/home/Capabilities'
import GitHubRepos from '@/components/home/GitHubRepos'
import Services from '@/components/home/Services'
import Contact from '@/components/contact/Contact'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-col">
        <Hero />
        <Marquee />
        <Projects />
        <Freelance />
        <Experience />
        <Capabilities />
        <GitHubRepos />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
