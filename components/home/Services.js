import { LayoutDashboard, Layers, Radio, ShieldCheck } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import SpotlightCard from '@/components/ui/SpotlightCard'
import Process from '@/components/home/Process'
import { services } from '@/data/services'

const icons = {
  layers: Layers,
  dashboard: LayoutDashboard,
  radio: Radio,
  shield: ShieldCheck,
}

export default function Services() {
  return (
    <Section id="services">
      <SectionHeader sectionId="services" eyebrow="How I can help" title="Everything a business needs online.">
        Whether you run a shop, a school or a startup, these are the things I can build for you.
      </SectionHeader>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {services.map((service) => {
          const Icon = icons[service.icon]

          return (
            <SpotlightCard key={service.title} className="flex flex-col gap-6 p-8 transition-transform duration-300 hover:-translate-y-1">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-canvas">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
              <p className="text-lg leading-relaxed text-muted">{service.description}</p>
            </SpotlightCard>
          )
        })}
      </div>

      <Process />
    </Section>
  )
}
