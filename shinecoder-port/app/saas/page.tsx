'use client'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SaaSHero } from '@/components/saas/SaaSHero'
import { SaaSProductModules } from '@/components/saas/SaaSProductModules'
import { CoreSystem } from '@/components/saas/CoreSystem'
import { BillingSubscription } from '@/components/saas/BillingSubscription'
import { AnalyticsReports } from '@/components/saas/AnalyticsReports'
import { Integrations } from '@/components/saas/Integrations'
import { Testimonials } from '@/components/sections/Testimonials'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import { AskYourQuestion } from '@/components/sections/AskYourQuestion'

export default function SaaSHomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <SaaSHero />
      <SaaSProductModules />
      <CoreSystem />
      <BillingSubscription />
      <AnalyticsReports />
      <Integrations />
      <Testimonials />
      <WhyChooseUs />
      <AskYourQuestion />
      <Footer />
    </main>
  )
}
