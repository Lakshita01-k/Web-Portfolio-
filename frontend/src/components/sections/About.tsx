import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { fadeSlideUp, fadeSlideLeft, staggerContainer } from '@/lib/motion'
import { Brain, GraduationCap, Users } from 'lucide-react'

const HIGHLIGHTS = [
  {
    icon: <GraduationCap size={22} />,
    title: 'FCRIT — Computer Engineering',
    desc:  '2nd Year student (3rd Semester) at Fr. Conceicao Rodrigues Institute of Technology, Vashi. CGPA: 9.65.',
  },
  {
    icon: <Brain size={22} />,
    title: 'Machine Learning & AI',
    desc:  'Passionate about ML/AI and actively exploring how artificial intelligence can solve real-world safety problems.',
  },
  {
    icon: <Users size={22} />,
    title: 'AIDL Club — FCRIT',
    desc:  'Active member of the Artificial Intelligence and Deep Learning Club at FCRIT, attending multiple AI/ML workshops.',
  },
]

export default function About() {
  const ref    = useRef(null)
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative z-10 section-padding">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Text */}
          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeSlideLeft}
          >
            <p className="section-label">About Me</p>
            <h2 className="section-heading mb-6">
              Curious about{' '}
              <span className="gradient-text italic">intelligence</span>{' '}
              and how AI shapes the world.
            </h2>
            <div className="space-y-4 text-[var(--fg-muted)] leading-relaxed text-lg">
              <p>
                I'm <strong className="text-[var(--fg)]">Lakshita Kuckian</strong>, a second-year
                Computer Engineering student at{' '}
                <strong className="text-[var(--fg)]">
                  Fr. Conceicao Rodrigues Institute of Technology (FCRIT)
                </strong>{' '}
                — currently in my 3rd semester, with a CGPA of{' '}
                <strong className="text-[var(--node)]">9.65</strong>.
              </p>
              <p>
                My interest in Machine Learning and AI was sparked through the{' '}
                <strong className="text-[var(--fg)]">
                  AIDL (Artificial Intelligence and Deep Learning) Club
                </strong>{' '}
                at FCRIT, where I've attended multiple workshops. I'm actively
                exploring how AI can be applied to real-world safety problems.
              </p>
              <p>
                Currently researching an ML-based system to help people identify the safest
                transit stops and commute paths — an area where I believe AI can make a
                meaningful difference.
              </p>
            </div>

            {/* CGPA badge */}
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full
                            bg-[var(--node)]/10 border border-[var(--node)]/30
                            font-mono text-sm text-[var(--node)]
                            shadow-[0_0_12px_rgba(0,212,255,0.15)]">
              🎓 CGPA: 9.65 &nbsp;·&nbsp; 3rd Semester, FCRIT
            </div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="grid gap-4"
          >
            {HIGHLIGHTS.map((h) => (
              <motion.div
                key={h.title}
                variants={fadeSlideUp}
                className="glass-hover rounded-xl p-5 flex gap-4 items-start"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg
                                bg-[var(--node)]/10 border border-[var(--node)]/20
                                flex items-center justify-center text-[var(--node)]">
                  {h.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--fg)] mb-1">{h.title}</h3>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
