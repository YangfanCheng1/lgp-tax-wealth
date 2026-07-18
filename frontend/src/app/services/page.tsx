import type { Metadata } from 'next'
import ServicesHero from '@/components/services/ServicesHero'
import ServicesSection from '@/components/services/ServicesSection'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore LGP Tax & Wealth Management services: tax planning, wealth management, retirement planning, estate planning, and more.',
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesSection />
    </>
  )
}
