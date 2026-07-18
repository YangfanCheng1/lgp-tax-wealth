'use client'

import { useLanguage } from '@/lib/LanguageContext'

const EmailIcon = (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
)

const PhoneIcon = (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
)

const OfficeIcon = (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const HoursIcon = (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

export default function ContactInfo() {
  const { t } = useLanguage()

  const contactDetails = [
    { label: t.contactPage.labels.email, value: 'pengli0216@gmail.com', icon: EmailIcon },
    { label: t.contactPage.labels.phone, value: '(347) 610-5286', icon: PhoneIcon },
    { label: t.contactPage.labels.office, value: '123 Financial Plaza, Suite 100', icon: OfficeIcon },
    { label: t.contactPage.labels.hours, value: t.contactPage.hoursValue, icon: HoursIcon },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-navy mb-2">{t.contactPage.infoHeading}</h2>
        <p className="font-body text-gray-600 text-sm leading-relaxed">
          {t.contactPage.infoText}
        </p>
      </div>

      <div className="space-y-4">
        {contactDetails.map(({ label, value, icon }) => (
          <div key={label} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center flex-shrink-0 text-gold">
              {icon}
            </div>
            <div>
              <p className="font-body text-xs text-gold font-semibold uppercase tracking-widest">
                {label}
              </p>
              <p className="font-body text-sm text-gray-700 mt-0.5">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="pt-4 border-t border-gray-200">
        <p className="font-body text-xs text-gray-400 leading-relaxed">
          {t.contactPage.disclaimer}
        </p>
      </div>
    </div>
  )
}
