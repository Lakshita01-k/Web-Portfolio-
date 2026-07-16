import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeSlideUp } from '@/lib/motion'

interface SectionTitleProps {
  label: string
  title: string
  subtitle?: string
}

export default function SectionTitle({ label, title, subtitle }: SectionTitleProps) {
  const ref = useRef(null)
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeSlideUp}
      className="mb-12 md:mb-16"
    >
      <p className="section-label">{label}</p>
      <h2 className="section-heading mb-4">{title}</h2>
      {subtitle && (
        <p className="text-[var(--fg-muted)] text-lg max-w-2xl leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  )
}
