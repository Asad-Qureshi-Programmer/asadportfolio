import { getTech } from '@/lib/tech'

export default function ToolTile({ name, delayMs = 0 }) {
  const { Icon, color } = getTech(name)

  return (
    <div
      style={{ '--float-delay': `${delayMs}ms` }}
      className="float-tile flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-raised p-5 text-center"
    >
      <Icon aria-hidden="true" className="size-12" style={{ color }} />
      <span className="text-sm font-medium text-fg">{name}</span>
    </div>
  )
}
