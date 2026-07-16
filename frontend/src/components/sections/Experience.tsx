import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Users, Microscope, Zap } from 'lucide-react'
import { staggerContainer, fadeSlideUp } from '@/lib/motion'
import SectionTitle from '@/components/ui/SectionTitle'

interface TimelineEntry {
  id: number
  icon: React.ReactNode
  date: string
  title: string
  org: string
  description: string
  type: 'education' | 'club' | 'workshop' | 'research'
  ongoing?: boolean
}

const TIMELINE: TimelineEntry[] = [
  {
    id: 1,
    icon: <GraduationCap size={18} />,
    date: 'Aug 2024',
    title: 'Joined FCRIT — Computer Engineering',
    org: 'Fr. Conceicao Rodrigues Institute of Technology, Vashi',
    description:
      'Began 4-year B.E. Computer Engineering program. Currently in 3rd Semester with CGPA 9.65.',
    type: 'education',
  },
  {
    id: 2,
    icon: <Users size={18} />,
    date: 'Sep 2024',
    title: 'Joined AIDL Club',
    org: 'Artificial Intelligence and Deep Learning Club — FCRIT',
    description:
      'Became an active member of the AIDL Club at FCRIT, engaging with a community of students passionate about AI and machine learning.',
    type: 'club',
  },
  {
    id: 3,
    icon: <Zap size={18} />,
    date: '2024 – 2025',
    title: 'AI/ML Workshop Participation',
    org: 'AIDL Club — FCRIT',
    description:
      'Attended multiple AI/ML workshops through the AIDL Club, covering foundational to intermediate concepts in machine learning and deep learning.',
    type: 'workshop',
  },
  {
    id: 4,
    icon: <Microscope size={18} />,
    date: '2025 — Present',
    title: 'AI/ML Safety Research Project',
    org: 'Independent Research (Ongoing)',
    description:
      'Actively researching an ML-based system to identify the safest transit stops and commute paths. Aims to apply AI to real-world public safety decision-making.',
    /* TODO: Add supervisor/mentor name, institution affiliation, and paper/abstract link as the project progresses */
    type: 'research',
    ongoing: true,
  },
]

const TYPE_COLORS: Record<TimelineEntry['type'], string> = {
  education: 'var(--node)',
  club: 'var(--violet)',
  workshop: '#34d399',
  research: '#f59e0b',
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-60px' })

  return (
    <section id="experience" className="relative z-10 section-padding bg-[var(--bg-2)]/60">
      <div className="section-container">
        <SectionTitle
          label="// timeline"
          title="My journey so far"
          subtitle="From the first day at FCRIT to an active research project — a snapshot of where I've been and where I'm headed."
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="relative max-w-3xl mx-auto"
        >
          {/* Vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b
                       from-transparent via-[var(--border)] to-transparent"
          />

          {TIMELINE.map((entry, i) => {
            const accentColor = TYPE_COLORS[entry.type]
            return (
              <motion.div
                key={entry.id}
                variants={fadeSlideUp}
                custom={i}
                className="relative pl-14 pb-12 last:pb-0"
              >
                {/* Icon node */}
                <div
                  className="absolute left-0 top-0 w-10 h-10 rounded-xl flex items-center justify-center
                             border shadow-[0_0_14px_rgba(0,0,0,0.3)]"
                  style={{
                    backgroundColor: `${accentColor}15`,
                    borderColor: `${accentColor}40`,
                    color: accentColor,
                  }}
                >
                  {entry.icon}
                </div>

                {/* Connector dot */}
                <div
                  className="absolute left-[18px] top-10 w-2 h-2 rounded-full translate-y-1 translate-x-[1px]"
                  style={{ backgroundColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }}
                />

                {/* Content card */}
                <div className="glass-hover rounded-xl p-5 border border-[var(--border)] bg-[var(--bg-3)]/60">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-[var(--fg)] leading-snug">{entry.title}</h3>
                        {entry.ongoing && (
                          <span
                            className="font-mono text-[10px] px-2 py-0.5 rounded-full border"
                            style={{
                              color: '#f59e0b',
                              borderColor: '#f59e0b50',
                              backgroundColor: '#f59e0b15',
                            }}
                          >
                            Ongoing
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-xs text-[var(--fg-muted)] mt-0.5">{entry.org}</p>
                    </div>
                    <span
                      className="font-mono text-xs shrink-0 px-2.5 py-1 rounded-full border"
                      style={{
                        color: accentColor,
                        borderColor: `${accentColor}40`,
                        backgroundColor: `${accentColor}10`,
                      }}
                    >
                      {entry.date}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{entry.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
