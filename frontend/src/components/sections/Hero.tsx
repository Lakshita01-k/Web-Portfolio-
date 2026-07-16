import { motion } from 'framer-motion'
import { letterVariant, staggerFast, fadeSlideUp } from '@/lib/motion'
import { ArrowDown } from 'lucide-react'

const NAME    = 'Lakshita Kuckian'
const TAGLINE = 'Aspiring ML/AI Engineer · 2nd Year at FCRIT · Exploring AI for Real-World Safety'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center section-container"
      aria-label="Hero"
    >
      {/* Radial glow behind name */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="w-[700px] h-[700px] rounded-full
                        bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.07)_0%,transparent_65%)]
                        animate-pulse-slow" />
      </div>

      <div className="relative">
        {/* Terminal-style label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0  }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-xs tracking-[0.3em] uppercase text-[var(--node)] mb-6"
        >
          <span className="opacity-60">&gt; </span>portfolio.init()
        </motion.p>

        {/* Name — letter by letter, single line */}
        <motion.h1
          variants={staggerFast}
          initial="hidden"
          animate="visible"
          transition={{ delayChildren: 0.4 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-none
                     text-[var(--fg)] mb-6 flex flex-nowrap justify-center whitespace-nowrap"
          aria-label={NAME}
        >
          {NAME.split('').map((char, i) => (
            <motion.span
              key={i}
              variants={letterVariant}
              className={`inline-block ${char === ' ' ? 'w-[0.25em]' : ''}`}
              aria-hidden="true"
            >
              {char !== ' ' ? char : '\u00A0'}
            </motion.span>
          ))}
        </motion.h1>

        {/* Tagline */}
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.0 }}
          className="flex items-center justify-center gap-1 mb-10"
        >
          <p className="font-mono text-sm sm:text-base text-[var(--fg-muted)] tracking-wide">
            {TAGLINE}
          </p>
          <span
            className="inline-block w-0.5 h-5 bg-[var(--node)] animate-blink ml-1"
            aria-hidden="true"
          />
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-primary"
          >
            View Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-ghost"
          >
            Get In Touch
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.8 }}
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center
                   gap-2 text-[var(--fg-muted)] hover:text-[var(--node)] transition-colors group"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-xs tracking-widest">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  )
}
