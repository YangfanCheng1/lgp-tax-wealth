'use client'

import Image from 'next/image'
import SectionWrapper from '@/components/ui/SectionWrapper'
import GoldDivider from '@/components/ui/GoldDivider'
import { useLanguage } from '@/lib/LanguageContext'

export default function WhoWeAreSection() {
  const { t } = useLanguage()

  return (
    <SectionWrapper className="bg-white" id="about">
      {/* Top: bio + photo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-14">

        {/* Left — bio text */}
        <div>
          <p className="font-body text-gold text-xs tracking-[0.25em] uppercase font-semibold mb-3">
            {t.whoWeAre.eyebrow}
          </p>
          <h2 className="section-heading gold-accent-left mb-4">{t.whoWeAre.heading}</h2>
          <GoldDivider align="left" className="mb-6" />

          <div className="space-y-4 text-gray-600 font-body leading-relaxed">
            {t.whoWeAre.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {t.whoWeAre.badges.map((v) => (
              <span
                key={v}
                className="inline-flex items-center gap-2 px-4 py-2 bg-light-gray rounded-full text-sm font-body font-medium text-navy"
              >
                <svg className="w-4 h-4 text-gold flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {v}
              </span>
            ))}
          </div>
        </div>

        {/* Right — photo */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-72 sm:w-80">
            {/* Offset navy shadow block */}
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-navy rounded-2xl" />
            {/* Gold accent dot */}
            <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-gold opacity-80 z-10" />
            {/* Photo container */}
            <div className="relative rounded-2xl overflow-hidden border-4 border-gold/50 shadow-xl z-10">
              <Image
                src="/louisa.jpg"
                alt="Louisa G. Peng, CFP® CMA EA"
                width={400}
                height={480}
                className="w-full object-cover object-top"
                priority
              />
              {/* Navy gradient overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-navy via-navy/70 to-transparent" />
              {/* Name / credentials overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-display text-white font-bold text-lg leading-tight">
                  Louisa G. Peng
                </p>
                <p className="font-body text-gold text-sm mt-1 tracking-wide">
                  CFP® &middot; CMA® &middot; EA &middot; MBA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom — stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-gray-100 pt-10">
        {t.whoWeAre.stats.map(({ value, label }) => (
          <div key={label} className="text-center p-4 rounded-xl bg-light-gray">
            <p className="font-display text-3xl font-bold text-navy mb-1">{value}</p>
            <p className="font-body text-xs text-gray-500 leading-snug uppercase tracking-wider">
              {label}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
