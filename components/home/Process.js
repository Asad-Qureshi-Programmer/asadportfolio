import { processSteps } from '@/data/services'

export default function Process() {
  return (
    <div className="mt-20 flex flex-col gap-8">
      <h3 className="font-display text-2xl font-semibold">How a project runs</h3>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-4 rounded-3xl border border-line bg-raised p-6">
            <span className="flex size-9 items-center justify-center rounded-full bg-canvas font-display text-sm text-accent">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h4 className="font-display text-xl font-semibold">{step.title}</h4>
            <p className="leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
