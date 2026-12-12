export default function SectionHeader({ sectionId, eyebrow, title, children }) {
  return (
    <header className="flex max-w-3xl flex-col gap-5">
      <p className="flex items-center gap-3 text-sm font-medium text-accent">
        <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
        {eyebrow}
      </p>
      <h2
        id={`${sectionId}-title`}
        className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance md:text-5xl"
      >
        {title}
      </h2>
      {children && <div className="max-w-xl text-lg leading-relaxed text-muted">{children}</div>}
    </header>
  )
}
