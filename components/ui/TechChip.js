import { getTech } from '@/lib/tech'

export default function TechChip({ name }) {
  const { Icon, color } = getTech(name)

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-raised px-3 py-1.5 text-sm text-fg">
      <Icon aria-hidden="true" className="size-4 shrink-0" style={{ color }} />
      {name}
    </span>
  )
}
