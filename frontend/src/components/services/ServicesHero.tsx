'use client'

import { useLanguage } from '@/lib/LanguageContext'

export default function ServicesHero() {
  const { t } = useLanguage()

  return (
    <section className="relative bg-hero-gradient pt-20 overflow-hidden">
      {/* Decorative line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-30"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="font-body text-gold text-xs tracking-[0.3em] uppercase font-semibold mb-4">
          {t.servicesPage.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-5">
          {t.servicesPage.heading}
        </h1>
        <div
          aria-hidden="true"
          className="h-0.5 w-16 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6"
        />
        <p className="font-body text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
          {t.servicesPage.subheading}
        </p>
      </div>
    </section>
  )
}
