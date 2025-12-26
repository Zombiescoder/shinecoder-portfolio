import { Hero } from '@/components/sections/Hero'
import { Technologies } from '@/components/sections/Technologies'
import { Products } from '@/components/sections/Products'
import { Projects } from '@/components/sections/Projects'
import { Testimonials } from '@/components/sections/Testimonials'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ThemeUploader } from '@/components/theme/ThemeUploader'
import { AskYourQuestion } from '@/components/sections/AskYourQuestion'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Technologies />
      <Products />
      <Projects />
      <AskYourQuestion />
      <Testimonials />
      <WhyChooseUs />
      <Footer />
      <ThemeUploader />
    </main>
  )
}

