import SpotlightCard from '@/components/ui/SpotlightCard'
import { education } from '@/data/experience'

export default function Education() {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="px-2 font-display text-xl font-semibold">Education</h3>
      {education.map((item) => (
        <SpotlightCard key={item.title} className="flex flex-col gap-3 p-6">
          <p className="font-display text-lg leading-snug font-semibold">{item.title}</p>
          <p className="text-muted">{item.org}</p>
          <div className="mt-1 flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-raised px-3 py-1 text-muted">{item.period}</span>
            <span className="rounded-full bg-raised px-3 py-1 text-muted">{item.detail}</span>
          </div>
        </SpotlightCard>
      ))}
    </div>
  )
}
