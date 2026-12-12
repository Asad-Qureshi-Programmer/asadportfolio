import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import SpotlightCard from '@/components/ui/SpotlightCard'
import ToolTile from '@/components/ui/ToolTile'
import { capabilities } from '@/data/capabilities'

const FLOAT_STAGGER_MS = 350
const FLOAT_CYCLE = 4

export default function Capabilities() {
  return (
    <Section id="skills">
      <SectionHeader sectionId="skills" eyebrow="Skills" title="Tools I use every day." />

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {capabilities.map((group) => (
          <SpotlightCard key={group.title} className="flex flex-col gap-8 p-7">
            <h3 className="font-display text-xl font-semibold">{group.title}</h3>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {group.items.map((item, index) => (
                <li key={item}>
                  <ToolTile name={item} delayMs={(index % FLOAT_CYCLE) * FLOAT_STAGGER_MS} />
                </li>
              ))}
            </ul>
          </SpotlightCard>
        ))}
      </div>
    </Section>
  )
}
