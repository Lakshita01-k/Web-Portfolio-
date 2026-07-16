import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, GitBranch, ExternalLink, Clock, CheckCircle2 } from 'lucide-react'
import { overlayVariant, modalVariant } from '@/lib/motion'
import Tag from '@/components/ui/Tag'
import type { Project } from '@/types'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  // Close on Escape
  useEffect(() => {
    if (!project) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [project, onClose])

  // Lock body scroll
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => closeRef.current?.focus(), 50)
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [project])

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="overlay"
            variants={overlayVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            variants={modalVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-2xl max-h-[90vh] overflow-y-auto
                            rounded-2xl border border-[var(--border)]
                            bg-[var(--bg-2)] shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              {/* Header */}
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 pb-4
                              bg-[var(--bg-2)] border-b border-[var(--border)]">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {project.status === 'ongoing' ? (
                      <span className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-full
                                       border border-amber-400/40 bg-amber-400/10 text-amber-400">
                        <Clock size={10} className="animate-pulse" /> Ongoing
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-full
                                       border border-emerald-400/40 bg-emerald-400/10 text-emerald-400">
                        <CheckCircle2 size={10} /> Completed
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[var(--fg)]">{project.title}</h2>
                </div>
                <button
                  ref={closeRef}
                  onClick={onClose}
                  className="shrink-0 p-2 rounded-lg text-[var(--fg-muted)] hover:text-[var(--node)]
                             hover:bg-[var(--bg-3)] transition-colors"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-5">
                <p className="text-[var(--fg-muted)] leading-relaxed">
                  {project.long_description || project.description}
                </p>

                {/* Tech stack */}
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[var(--node)] mb-2">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech_stack.map((t) => <Tag key={t} label={t} />)}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-3 flex-wrap">
                  {project.github_url ? (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost text-sm py-2 px-4"
                    >
                      <GitBranch size={15} /> GitHub
                    </a>
                  ) : (
                    /* TODO: Add GitHub link when repo is public */
                    <span className="font-mono text-xs text-[var(--fg-muted)] italic self-center">
                      GitHub link coming soon
                    </span>
                  )}
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm py-2 px-4"
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
