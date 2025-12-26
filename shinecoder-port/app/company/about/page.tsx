'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'
import { WhoWeAre } from '@/components/sections/WhoWeAre'
import { UserCentricSoftware } from '@/components/sections/UserCentricSoftware'
import { HowShinecoderStarted } from '@/components/sections/HowShinecoderStarted'
import { ShinecoderAtGlance } from '@/components/sections/ShinecoderAtGlance'
import { ProjectJourney } from '@/components/sections/ProjectJourney'
import { TechnologyWeUse } from '@/components/sections/TechnologyWeUse'
import AboutBg from '@/assets/About/about-bg.svg'
import { Footer } from '@/components/layout/Footer'

// Helper function to get image source
const getImageSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

export default function AboutPage() {
  const product = dropdownData.company.items.find(item => item.title === 'About Us')

  return (
    <>
   

      <div className='relative'>
        {/* Background Image */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10 dark:opacity-5"
          style={{
            backgroundImage: `url(${getImageSrc(AboutBg)})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />

        <div className="relative z-10">
          {/* Who We Are Section */}
          <WhoWeAre />

          {/* We Create User-Centric Software Section */}
          <UserCentricSoftware />
        </div>
      </div>
      {/* How Shinecoder Started Section */}
      <HowShinecoderStarted />

      {/* Shinecoder At A Glance Section */}
      <ShinecoderAtGlance />

      {/* Project Journey Section */}
      <ProjectJourney />

      {/* Technology We Use Section */}
      <TechnologyWeUse />


      <Footer />
     
    </>

  )
}
