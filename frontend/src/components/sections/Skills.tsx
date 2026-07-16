import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { staggerContainer, scaleIn } from '@/lib/motion'
import SectionTitle from '@/components/ui/SectionTitle'
import { Code2, Cpu, Wrench } from 'lucide-react'

interface SkillItem {
  name: string
  level: number // 1-5: visual indicator
}

interface SkillGroup {
  label: string
  icon: React.ReactNode
  color: string
  skills: SkillItem[]
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Programming Languages',
    icon: <Code2 size={20} />,
    color: 'var(--node)',
    skills: [
      { name: 'Python',  level: 4 },
      { name: 'Java',    level: 4 },
      { name: 'C++',     level: 3 },
      { name: 'C',       level: 3 },
    ],
  },
  {
    label: 'ML / AI — Libraries & Tools',
    icon: <Cpu size={20} />,
    color: 'var(--violet)',
    skills: [
      // TODO: Fill in as you learn more tools and frameworks
      // e.g. { name: 'NumPy', level: 3 }, { name: 'Pandas', level: 3 },
      //      { name: 'scikit-learn', level: 2 }, { name: 'TensorFlow', level: 2 }
    ],
  },
  {
    label: 'Developer Tools',
    icon: <Wrench size={20} />,
    color: '#34d399', // emerald
    skills: [
      { name: 'Git',        level: 3 },
      { name: 'VS Code',    level: 5 },
      { name: 'MySQL',      level: 3 },
      { name: 'IntelliJ',   level: 3 },
    ],
  },
]

function LevelDots({ level, color }: { level: number; color: string }) {
  return (
    <div className="flex gap-1" aria-label={`Proficiency: ${level} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full transition-all duration-300"
          style={{
            backgroundColor: i < level ? color : 'var(--border)',
            boxShadow: i < level ? `0 0 6px ${color}60` : 'none',
          }}
        />
      ))}
    </div>
  )
}

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <motion.div
      variants={scaleIn}
      className="glass-hover rounded-2xl p-6 border border-[var(--border)] bg-[var(--bg-3)]/60"
    >
      {/* Group header */}
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[var(--border)]">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{
            backgroundColor: `${group.color}18`,
            border: `1px solid ${group.color}35`,
            color: group.color,
          }}
        >
          {group.icon}
        </div>
        <h3 className="font-semibold text-[var(--fg)] text-sm leading-tight">{group.label}</h3>
      </div>

      {/* Skills list */}
      {group.skills.length === 0 ? (
        <p className="font-mono text-xs text-[var(--fg-muted)] italic leading-relaxed">
          {/* Placeholder for ML/AI tools she'll add as she progresses */}
          Expanding as I deepen my ML/AI knowledge — check back soon!
        </p>
      ) : (
        <ul className="space-y-3">
          {group.skills.map((skill) => (
            <li key={skill.name} className="flex items-center justify-between gap-3">
              <span className="font-mono text-sm text-[var(--fg-muted)]">{skill.name}</span>
              <LevelDots level={skill.level} color={group.color} />
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-60px' })

  return (
    <section id="skills" className="relative z-10 section-padding">
      <div className="section-container">
        <SectionTitle
          label="// skills"
          title="Tools of the trade"
          subtitle="Languages and tools I work with — the ML/AI section grows as I learn."
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SKILL_GROUPS.map((group) => (
            <SkillCard key={group.label} group={group} />
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center font-mono text-xs text-[var(--fg-muted)] italic"
        >
          {/* Reminder to fill in ML/AI frameworks as learning progresses */}
          * ML & AI tools section intentionally left open — update as your toolkit grows.
        </motion.p>
      </div>
    </section>
  )
}
