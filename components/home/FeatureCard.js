import SpotlightCard from '@/components/ui/SpotlightCard'
import { cn } from '@/lib/utils'

export default function FeatureCard({ icon: Icon, title, description, className, style }) {
  return (
    <SpotlightCard style={style} className={cn('flex flex-col gap-8 p-8', className)}>
      <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-canvas">
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-xl font-semibold">{title}</h3>
        <p className="leading-relaxed text-muted">{description}</p>
      </div>
    </SpotlightCard>
  )
}
