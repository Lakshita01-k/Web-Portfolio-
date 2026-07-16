import { useState, useRef, type FormEvent } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Loader2, Mail, User, MessageSquare } from 'lucide-react'
import { fadeSlideUp, fadeSlideLeft, fadeSlideRight, staggerContainer } from '@/lib/motion'
import SectionTitle from '@/components/ui/SectionTitle'
import { submitContact } from '@/lib/api'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

const CONTACT_INFO = [
  {
    icon: <Mail size={18} />,
    label: 'Email',
    value: 'lakshitakuckian@gmail.com', // TODO: Update with your actual email
    href: 'mailto:lakshitakuckian@gmail.com',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [state, setState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const ref = useRef(null)
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-60px' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setState('submitting')
    setErrorMsg('')
    try {
      await submitContact(form)
      setState('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err: unknown) {
      setState('error')
      const axiosErr = err as { response?: { data?: { detail?: string } } }
      setErrorMsg(
        axiosErr?.response?.data?.detail
          ? String(axiosErr.response.data.detail)
          : 'Something went wrong. Please try again.'
      )
    }
  }

  const inputClass =
    'w-full bg-[var(--bg-3)]/60 border border-[var(--border)] rounded-lg px-4 py-3 text-[var(--fg)] ' +
    'placeholder:text-[var(--fg-muted)]/60 font-mono text-sm ' +
    'focus:outline-none focus:ring-2 focus:ring-[var(--node)]/50 focus:border-[var(--node)]/60 ' +
    'transition-all duration-200 hover:border-[var(--node)]/30'

  return (
    <section id="contact" className="relative z-10 section-padding">
      <div className="section-container">
        <SectionTitle
          label="// contact"
          title="Let's talk"
          subtitle="Whether you have a project idea, a question about my research, or just want to connect — I'd love to hear from you."
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start max-w-5xl mx-auto"
        >
          {/* Left — info */}
          <motion.div variants={fadeSlideLeft} className="lg:col-span-2 space-y-6">
            <div>
              <p className="text-[var(--fg-muted)] leading-relaxed mb-6">
                I'm open to internship opportunities, research collaborations, and conversations
                about AI/ML and its applications to real-world safety. Don't hesitate to reach out.
              </p>
              {CONTACT_INFO.map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[var(--node)]/10 border border-[var(--node)]/20
                                  flex items-center justify-center text-[var(--node)] shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="font-mono text-xs text-[var(--fg-muted)]">{label}</p>
                    <a
                      href={href}
                      className="text-sm font-semibold text-[var(--fg)] hover:text-[var(--node)] transition-colors"
                    >
                      {value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links placeholder */}
            <div className="rounded-xl p-4 border border-dashed border-[var(--border)] bg-[var(--bg-3)]/40">
              <p className="font-mono text-xs text-[var(--fg-muted)] italic">
                {/* TODO: Add GitHub, LinkedIn profile links here */}
                📌 Social / profile links — add GitHub & LinkedIn URLs in Footer.tsx and here.
              </p>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div variants={fadeSlideRight} className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {state === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center text-center gap-4 py-16 rounded-2xl
                             border border-emerald-400/30 bg-emerald-400/5"
                >
                  <CheckCircle size={48} className="text-emerald-400" />
                  <h3 className="font-serif text-2xl font-bold text-[var(--fg)]">Message sent!</h3>
                  <p className="text-[var(--fg-muted)] max-w-xs">
                    Thanks for reaching out. I'll get back to you as soon as I can.
                  </p>
                  <button
                    onClick={() => setState('idle')}
                    className="mt-2 btn-ghost text-sm py-2 px-5"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                  noValidate
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="flex items-center gap-1.5 font-mono text-xs text-[var(--node)] uppercase tracking-wider">
                        <User size={12} /> Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className={inputClass}
                        disabled={state === 'submitting'}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="flex items-center gap-1.5 font-mono text-xs text-[var(--node)] uppercase tracking-wider">
                        <Mail size={12} /> Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className={inputClass}
                        disabled={state === 'submitting'}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="flex items-center gap-1.5 font-mono text-xs text-[var(--node)] uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Research collaboration / Internship / General enquiry"
                      className={inputClass}
                      disabled={state === 'submitting'}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="flex items-center gap-1.5 font-mono text-xs text-[var(--node)] uppercase tracking-wider">
                      <MessageSquare size={12} /> Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your idea, project, or question..."
                      className={`${inputClass} resize-none`}
                      disabled={state === 'submitting'}
                    />
                  </div>

                  {state === 'error' && (
                    <motion.div
                      variants={fadeSlideUp}
                      initial="hidden"
                      animate="visible"
                      className="flex items-center gap-2 text-red-400 font-mono text-sm
                                 bg-red-400/10 border border-red-400/30 rounded-lg px-4 py-3"
                    >
                      <AlertCircle size={16} className="shrink-0" />
                      {errorMsg}
                    </motion.div>
                  )}

                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={state === 'submitting'}
                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                  >
                    {state === 'submitting' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
