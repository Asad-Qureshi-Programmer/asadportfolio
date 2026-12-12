import { marqueeTerms } from '@/data/capabilities'

export default function Marquee() {
  const repeatedTerms = [...marqueeTerms, ...marqueeTerms]

  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-7xl overflow-hidden py-10">
      <div className="marquee-track flex w-max font-display text-3xl font-medium whitespace-nowrap text-muted md:text-4xl">
        {repeatedTerms.map((term, index) => (
          <span key={`${term}-${index}`} className="flex shrink-0 items-center gap-10 pr-10">
            {term}
            <span className="size-2.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}
