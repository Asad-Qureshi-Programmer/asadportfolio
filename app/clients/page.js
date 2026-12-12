import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import Freelance from '@/components/home/Freelance'

export const metadata = {
  title: 'Clients',
  description: 'Websites built for clients, including EduWizardians and AQ Consulting.',
}

export default function ClientsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-col">
        <Freelance />
      </main>
      <SiteFooter />
    </>
  )
}
