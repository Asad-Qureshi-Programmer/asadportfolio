import Link from 'next/link'
import { ArrowUpRight, Globe, LayoutDashboard, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import SpotlightCard from '@/components/ui/SpotlightCard'
import RotatingWords from '@/components/ui/RotatingWords'
import FeatureCard from '@/components/home/FeatureCard'

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 px-6 pt-8 pb-4 md:grid-cols-6 md:px-10 md:pt-10"
    >
      <SpotlightCard
        automatic
        style={{ '--delay': '0ms' }}
        className="enter flex min-h-112 flex-col justify-between gap-12 p-8 md:col-span-4 md:row-span-2 md:p-12"
      >
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-raised px-4 py-1.5 text-sm text-muted">Full stack developer</span>
          <span className="rounded-full bg-raised px-4 py-1.5 text-sm text-muted">Websites and web apps</span>
        </div>

        <div className="flex flex-col gap-6">
          <h1
            id="hero-title"
            className="font-display text-[clamp(3.25rem,9vw,7rem)] leading-[0.95] font-semibold tracking-tight"
          >
            Asad
            <br />
            Qureshi
          </h1>
          <p className="flex flex-wrap items-baseline gap-x-3 text-2xl md:text-3xl">
            <span>I build</span>
            <RotatingWords words={profile.roles} />
          </p>
          <p className="max-w-xl text-lg leading-relaxed text-muted">{profile.headline}</p>
        </div>
      </SpotlightCard>

      <SpotlightCard
        style={{ '--delay': '120ms' }}
        className="enter flex flex-col justify-between gap-8 p-6 md:col-span-2"
      >
        <p className="flex items-center gap-3 text-sm text-muted">
          <span aria-hidden="true" className="pulse-ring relative size-2.5 rounded-full bg-accent" />
          Available now
        </p>
        <p className="font-display text-xl leading-snug">{profile.availability}</p>
      </SpotlightCard>

      <SpotlightCard
        style={{ '--delay': '220ms' }}
        className="enter flex flex-col justify-between gap-8 p-6 md:col-span-2"
      >
        <p className="flex items-center gap-2 text-sm text-muted">
          <MapPin aria-hidden="true" className="size-4" />
          Based in
        </p>
        <p className="font-display text-2xl leading-snug font-semibold md:text-3xl">{profile.location}</p>
      </SpotlightCard>

      <FeatureCard
        style={{ '--delay': '320ms' }}
        className="enter md:col-span-2"
        icon={Globe}
        title="Websites"
        description="Clear, fast websites that show what you offer and make it easy for customers to get in touch."
      />
      <FeatureCard
        style={{ '--delay': '420ms' }}
        className="enter md:col-span-2"
        icon={LayoutDashboard}
        title="Dashboards and tools"
        description="Simple screens to manage customers, orders and bookings in one place."
      />
      <Link
        href="/#projects"
        style={{ '--delay': '520ms' }}
        className="enter group flex flex-col justify-between gap-10 rounded-3xl bg-accent p-8 text-canvas transition-transform duration-300 hover:-translate-y-1 md:col-span-2"
      >
        <span className="font-display text-2xl leading-snug font-semibold">See the work I have done</span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </Link>
    </section>
  )
}
