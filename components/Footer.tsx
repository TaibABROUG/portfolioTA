'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Github, Linkedin, Mail, Heart, Code, Rocket } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const { t } = useLanguage()

  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/TaibABROUG',
      label: 'GitHub',
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/taib-abroug',
      label: 'LinkedIn',
    },
    {
      icon: Mail,
      href: 'mailto:taibabro@gmail.com',
      label: 'Email',
    },
  ]

  const techStack = [
    { name: 'Next.js', href: 'https://nextjs.org' },
    { name: 'Tailwind CSS', href: 'https://tailwindcss.com' },
  ]

  return (
    <footer
      ref={ref}
      className="relative border-t border-white/10 bg-gradient-to-b from-transparent to-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold gradient-text">
                Taib ABROUG
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {t.footer.description}
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {t.nav.about}
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {t.nav.experience}
                  </a>
                </li>
                <li>
                  <a
                    href="#education"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {t.nav.education}
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {t.nav.contact}
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
                {t.footer.connect}
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      isInView
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 20 }
                    }
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-8">
            {/* Combined Copyright, Tech Stack, and Deployment */}
            <div className="flex flex-col items-center justify-center gap-2 text-center">
              {/* Copyright - First, larger text */}
              <div className="flex items-center gap-2 text-sm text-white/80 flex-wrap justify-center">
                <span className="whitespace-nowrap">{t.footer.copyright}</span>
                <span className="font-medium whitespace-nowrap">Taib ABROUG</span>
                <Heart
                  size={14}
                  className="text-red-500 fill-red-500 animate-pulse flex-shrink-0"
                />
                <span className="text-white/40 whitespace-nowrap">•</span>
                <span className="whitespace-nowrap">
                  {currentYear} {t.footer.allRightsReserved}
                </span>
              </div>

              {/* Tech Stack and Deployment - Smaller text */}
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-white/50">
                <div className="flex items-center gap-1.5">
                  <Code size={12} className="text-blue-400" />
                  <span>{t.footer.builtWith}</span>
                  <div className="flex items-center gap-1.5">
                    {techStack.map((tech, index) => (
                      <span key={tech.name}>
                        <a
                          href={tech.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          {tech.name}
                        </a>
                        {index < techStack.length - 1 && (
                          <span className="mx-1.5 text-white/30">•</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="text-white/30">•</span>
                <div className="flex items-center gap-1.5">
                  <Rocket size={12} className="text-purple-400" />
                  <span>{t.footer.deployedWith}</span>
                  <a
                    href="https://vercel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Vercel
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

