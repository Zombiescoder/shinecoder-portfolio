'use client'

import { motion } from 'framer-motion'
import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'
import {
  SiAngular,
  SiTypescript,
  SiTailwindcss,
  SiSass,
  SiReact,
  SiNodedotjs,
  SiDotnet,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiAmazon,
  SiDocker,
  SiKubernetes,
  SiJenkins,
  SiGit,
  SiGithubactions,
  SiFlutter,
} from 'react-icons/si'
import { FaMobileAlt, FaCloud } from 'react-icons/fa'

// Technology data organized by category
const techCategories = [
  {
    title: 'Frontend',
    technologies: [
      { name: 'Angular', icon: SiAngular, color: '#DD0031' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Sass', icon: SiSass, color: '#CC6699' },
    ],
  },
  {
    title: 'Backend',
    technologies: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: '.NET Core', icon: SiDotnet, color: '#512BD4' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
    ],
  },
  {
    title: 'Database & Cloud',
    technologies: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'AWS', icon: SiAmazon, color: '#FF9900' },
      { name: 'Azure', icon: FaCloud, color: '#0078D4' },
    ],
  },
  {
    title: 'Mobile',
    technologies: [
      { name: 'React Native', icon: SiReact, color: '#61DAFB' },
      { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
      { name: 'Angular', icon: SiAngular, color: '#DD0031' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Mobile', icon: FaMobileAlt, color: '#000000' },
    ],
  },
  {
    title: 'DevOps & Tools',
    technologies: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
      { name: 'Jenkins', icon: SiJenkins, color: '#D24939' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub Actions', icon: SiGithubactions, color: '#2088FF' },
    ],
  },
]

export default function TechStackPage() {
  const product = dropdownData.company.items.find(item => item.title === 'Tech Stack')

  return (
    <ProductPageTemplate
      title={product?.title || 'Tech Stack'}
      subtitle="Technologies We Use"
      description={product?.description || 'Technologies and frameworks we use to build amazing solutions.'}
      icon={product?.icon}
      heroBgColor="from-purple-50 to-white"
    >
      {/* Overview Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 relative">
        {/* Hexagonal Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z' fill='%233B82F6'/%3E%3C/svg%3E")`,
              backgroundSize: '100px 100px',
            }}
          ></div>
        </div>

      </section>
      <div className="relative z-10 max-w-4xl mx-auto my-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-brand-primary dark:text-brand-secondary relative inline-block">
            OVERVIEW
            <span className="absolute bottom-0 left-0 right-0 h-1 bg-blue-400 dark:bg-blue-500"></span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
            We use modern and reliable technologies to build clean, secure and scalable products. Our stack is selected based on performance, compatibility and long-term support.
          </p>
        </motion.div>
      </div>

      {/* Technology Categories */}
      {techCategories.map((category, categoryIndex) => (
        <section
          key={category.title}
          className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 relative bg-white dark:bg-gray-900"
        >
          {/* Hexagonal Background Pattern */}

          <div className="relative z-10 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="mb-8 sm:mb-12"
            >
              <h2
                className="text-3xl flex justify-center items-center sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 relative text-gray-900 dark:text-white"
              >
                {category.title}
                
              </h2>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8">
              {category.technologies.map((tech, techIndex) => {
                const IconComponent = tech.icon
                return (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: (categoryIndex * 0.1) + (techIndex * 0.05),
                    }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="flex flex-col items-center space-y-4 group cursor-pointer"
                  >
                    {/* Icon Container */}
                    <div
                      className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-lg flex items-center justify-center shadow-xl transition-all duration-300 group-hover:shadow-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
                      style={{
                        backgroundColor: `${tech.color}15`,
                      }}
                    >
                      <IconComponent
                        className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16`}
                        style={{ color: tech.color }}
                      />
                    </div>
                    {/* Technology Name */}
                    <p
                      className="text-sm sm:text-base font-medium text-center text-gray-700 dark:text-gray-300"
                    >
                      {tech.name}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      ))}
    </ProductPageTemplate>
  )
}
