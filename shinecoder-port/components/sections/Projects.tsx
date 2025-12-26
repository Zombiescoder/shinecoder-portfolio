'use client'

import { motion } from 'framer-motion'

// Import project images
import Project1 from '@/assets/home/OurProjects/iPad Pro (landscape).svg'
import Project2 from '@/assets/home/OurProjects/iPad Pro (landscape) (1).svg'
import Project3 from '@/assets/home/OurProjects/iPad Pro (landscape) (2).svg'
import Project4 from '@/assets/home/OurProjects/iPad Pro (landscape) (3).svg'
import Project5 from '@/assets/home/OurProjects/iPad Pro (landscape) (4).svg'
import Project6 from '@/assets/home/OurProjects/iPad Pro (landscape) (5).svg'
import Project7 from '@/assets/home/OurProjects/iPad Pro (landscape) (6).svg'
import Project8 from '@/assets/home/OurProjects/iPad Pro (landscape) (7).svg'
import Project9 from '@/assets/home/OurProjects/Group 1321318185.svg'
import Project10 from '@/assets/home/OurProjects/new (8).svg'

// Helper function to get SVG source
const getSvgSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

const projects = [
  {
    id: 1,
    title: 'Dashboard',
    image: Project1
  },
  {
    id: 2,
    title: 'Website',
    image: Project2
  },
  {
    id: 3,
    title: 'Website',
    image: Project3
  },
  {
    id: 4,
    title: 'Website',
    image: Project4
  },
  {
    id: 5,
    title: 'Website',
    image: Project5
  },
  {
    id: 6,
    title: 'Website',
    image: Project6
  },
  {
    id: 7,
    title: 'Website',
    image: Project7
  },
  {
    id: 8,
    title: 'Website',
    image: Project8
  },
  {
    id: 9,
    title: 'Website',
    image: Project9
  },
  {
    id: 10,
    title: 'Website',
    image: Project10
  },
]

export function Projects() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-red-600">OUR</span>{' '}
            <span className="text-gray-900 dark:text-white">PROJECTS</span>
          </h2>
        </motion.div>

        <div className="flex flex-col items-center gap-6">
          {/* Row 1 - 3 images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
            {projects.slice(0, 3).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
              >
                <div className="relative w-full aspect-[4/3] bg-white">
                  <img
                    src={getSvgSrc(project.image)}
                    alt={project.title}
                    className="w-full h-full object-contain p-2"
                    draggable={false}
                  />
                </div>

                {/* Overlay on hover - darkened background with title in center */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/50 flex items-center justify-center"
                >
                  <motion.h3
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-white text-2xl font-bold"
                  >
                    {project.title}
                  </motion.h3>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Row 2 - 2 images centered */}
          <div className="flex flex-wrap justify-center gap-6 w-full max-w-7xl">
            {projects.slice(3, 5).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 3) * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow cursor-pointer w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="relative w-full aspect-[4/3] bg-white">
                  <img
                    src={getSvgSrc(project.image)}
                    alt={project.title}
                    className="w-full h-full object-contain p-2"
                    draggable={false}
                  />
                </div>

                {/* Overlay on hover - darkened background with title in center */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/50 flex items-center justify-center"
                >
                  <motion.h3
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-white text-2xl font-bold"
                  >
                    {project.title}
                  </motion.h3>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Row 3 - 3 images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
            {projects.slice(5, 8).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 5) * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
              >
                <div className="relative w-full aspect-[4/3] bg-white">
                  <img
                    src={getSvgSrc(project.image)}
                    alt={project.title}
                    className="w-full h-full object-contain p-2"
                    draggable={false}
                  />
                </div>

                {/* Overlay on hover - darkened background with title in center */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/50 flex items-center justify-center"
                >
                  <motion.h3
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-white text-2xl font-bold"
                  >
                    {project.title}
                  </motion.h3>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Row 4 - 2 images centered */}
          <div className="flex flex-wrap justify-center gap-6 w-full max-w-7xl">
            {projects.slice(8, 10).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 8) * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow cursor-pointer w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="relative w-full aspect-[4/3] bg-white">
                  <img
                    src={getSvgSrc(project.image)}
                    alt={project.title}
                    className="w-full h-full object-contain p-2"
                    draggable={false}
                  />
                </div>

                {/* Overlay on hover - darkened background with title in center */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/50 flex items-center justify-center"
                >
                  <motion.h3
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-white text-2xl font-bold"
                  >
                    {project.title}
                  </motion.h3>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

