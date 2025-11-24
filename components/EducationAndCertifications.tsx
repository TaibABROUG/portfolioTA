'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function EducationAndCertifications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { t } = useLanguage()

  return (
    <section
      id="education"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">{t.education.title}</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Academic Path */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mr-4">
                  <GraduationCap className="text-blue-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {t.education.academic.title}
                </h3>
              </div>

              <div className="space-y-6">
                {t.education.academic.items.map((item: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      isInView
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 20 }
                    }
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="relative pl-8 border-l-2 border-blue-500/30"
                  >
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-400 rounded-full border-4 border-slate-900" />
                    <div className="glass rounded-xl p-5 hover:bg-white/5 transition-colors">
                      <h4 className="text-lg font-bold text-white mb-2">
                        {item.degree}
                      </h4>
                      <div className="flex items-center text-blue-400 mb-2 text-sm">
                        <MapPin size={14} className="mr-2" />
                        <span>{item.institution}</span>
                      </div>
                      <div className="flex items-center text-purple-400 text-sm mb-3">
                        <Calendar size={14} className="mr-2" />
                        <span>{item.period}</span>
                      </div>
                      {item.description && (
                        <p className="text-white/70 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mr-4">
                  <Award className="text-purple-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {t.education.certifications.title}
                </h3>
              </div>

              <div className="space-y-6">
                {t.education.certifications.items.map(
                  (item: any, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={
                        isInView
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 20 }
                      }
                      transition={{
                        duration: 0.5,
                        delay: 0.5 + index * 0.1,
                      }}
                      className="glass rounded-xl p-5 hover:scale-105 transition-transform"
                      whileHover={{ y: -5 }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-lg font-bold text-white flex-1">
                          {item.name}
                        </h4>
                        {item.issuer && (
                          <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs ml-2">
                            {item.issuer}
                          </span>
                        )}
                      </div>
                      {item.period && (
                        <div className="flex items-center text-purple-400 text-sm mb-2">
                          <Calendar size={14} className="mr-2" />
                          <span>{item.period}</span>
                        </div>
                      )}
                      {item.description && (
                        <p className="text-white/70 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      )}
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 text-sm mt-2 inline-flex items-center transition-colors"
                        >
                          {t.education.certifications.viewCertificate || 'View Certificate'} →
                        </a>
                      )}
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

