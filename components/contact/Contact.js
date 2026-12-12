import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { SiWhatsapp } from 'react-icons/si'
import { ButtonLink } from '@/components/ui/Button'
import CopyEmailButton from '@/components/contact/CopyEmailButton'
import { profile } from '@/data/profile'

export default function Contact() {
  const phoneHref = `tel:${profile.phone.replace(/\s/g, '')}`

  return (
    <Section id="contact" className="pb-16">
      <SpotlightCard className="flex flex-col gap-12 p-8 md:p-14">
        <SectionHeader sectionId="contact" eyebrow="Contact" title="Let's talk.">
          Have a project or a role in mind? Share a few details and I will get back to you.
        </SectionHeader>

        <a
          href={`mailto:${profile.email}`}
          className="font-display text-[clamp(1.4rem,4.4vw,4rem)] leading-none font-semibold tracking-tight break-words underline decoration-accent decoration-4 underline-offset-[0.25em] transition-colors hover:text-accent"
        >
          {profile.email}
        </a>

        <div className="flex flex-wrap gap-3">
          <CopyEmailButton email={profile.email} />
          <ButtonLink href={profile.whatsapp} external variant="outline">
            <SiWhatsapp aria-hidden="true" className="size-4" style={{ color: '#25d366' }} />
            WhatsApp
          </ButtonLink>
          <ButtonLink href={profile.resumeHref} external variant="outline" arrow>
            View resume
          </ButtonLink>
          <ButtonLink href={profile.linkedin} external variant="outline">
            LinkedIn
          </ButtonLink>
          <ButtonLink href={profile.github} external variant="outline">
            GitHub
          </ButtonLink>
        </div>

        <p className="text-muted">
          Phone{' '}
          <a href={phoneHref} className="text-fg underline underline-offset-4 hover:text-accent">
            {profile.phone}
          </a>
          <span aria-hidden="true" className="mx-3">
            /
          </span>
          {profile.location}
        </p>
      </SpotlightCard>
    </Section>
  )
}
