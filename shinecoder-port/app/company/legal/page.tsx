'use client'

import { motion } from 'framer-motion'
import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'

export default function LegalPage() {
  const product = dropdownData.company.items.find(item => item.title === 'Legal Info')

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  }

  const legalSections = [
    {
      title: 'COMPANY DETAILS',
      content: 'Shinecoder Technologies provides software development, UI/UX design and digital solutions for businesses. All services, products and templates listed on this website are developed and owned by Shinecoder unless stated otherwise.',
      gradient: true,
    },
    {
      title: 'Use of This Website',
      content: 'All content on this website, including text, graphics, designs and product descriptions, is for information purposes only. You may not copy, reuse or distribute any material without written permission.',
    },
    {
      title: 'Intellectual Property',
      content: 'Our code, designs, templates and digital assets are protected by copyright. When you purchase a product or project from us, you receive a license to use it based on the agreed terms. Ownership of the original source code remains with Shinecoder until full payment is completed.',
    },
    {
      title: 'Privacy and Data Handling',
      content: 'We collect basic contact details when you reach out to us. This information is used only to respond to your inquiry and is never shared with third parties. If your project requires hosting, APIs or third-party services, we follow standard security and data protection practices.',
    },
    {
      title: 'Project Terms',
      content: 'All timelines, deliverables and costs are shared before starting the project. Any new feature request may affect overall time and pricing. After deployment, support and maintenance are provided as per the chosen plan.',
    },
    {
      title: 'Liability',
      content: 'We work to ensure stable and secure applications. However, Shinecoder is not responsible for losses caused by misuse, third-party failures or unmanaged hosting environments.',
    },
  ]

  return (
    <ProductPageTemplate
      title={product?.title || 'Legal Info'}
      subtitle="Legal Documentation"
      description={product?.description || 'Terms of service, privacy policy, and legal documentation.'}
      icon={product?.icon}
      heroBgColor="from-gray-50 to-white"
    >
      {/* Legal Content Sections */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-navy">
        <div className="max-w-4xl mx-auto">
          {/* Hexagonal Background Pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z' fill='%233B82F6'/%3E%3C/svg%3E")`,
                backgroundSize: '100px 100px',
              }}
            ></div>
          </div>

          <div className="relative space-y-12 sm:space-y-16">
            {legalSections.map((section, index) => (
              <motion.div
                key={index}
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="space-y-4"
              >
                <h2
                  className={`text-2xl sm:text-3xl md:text-4xl font-bold ${section.gradient
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-blue-500'
                    : 'text-gray-900 dark:text-white'
                    }`}
                >
                  {section.title}
                </h2>
                <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 dark:bg-black">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-8"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Contact Us
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-8">
              If you have any questions regarding this Privacy Policy, please contact us at:
            </p>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <MdLocationOn className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                  Chikkaiah Complex, 2nd Cross Eastern Extension, Chaluvaiah Park, Nehru Nagar, Mandya - 571401, Karnataka, India
                </p>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <MdEmail className="w-6 h-6 text-white flex-shrink-0" />
                <a
                  href="mailto:info@shinecoder.com"
                  className="text-base sm:text-lg text-gray-300 hover:text-white transition-colors"
                >
                  info@shinecoder.com
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <MdPhone className="w-6 h-6 text-white flex-shrink-0" />
                <a
                  href="tel:+919480555553"
                  className="text-base sm:text-lg text-gray-300 hover:text-white transition-colors"
                >
                  +91 9480555553
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </ProductPageTemplate>
  )
}
