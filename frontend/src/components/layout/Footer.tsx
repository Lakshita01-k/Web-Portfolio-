import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-10 border-t border-[var(--border)] py-10">
      <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-sm text-[var(--fg-muted)]">
          © {year} <span className="gradient-text font-semibold">Lakshita Kuckian</span>
          <span className="ml-2 opacity-50">· Built with FastAPI + React</span>
        </p>
        <div className="flex items-center gap-4">
          {[
            /* TODO: Update these links with your real profiles */
            { icon: <Github size={18} />,   href: 'https://github.com/',   label: 'GitHub'   },
            { icon: <Linkedin size={18} />, href: 'https://linkedin.com/', label: 'LinkedIn' },
            { icon: <Mail size={18} />,     href: '#contact',              label: 'Email'    },
          ].map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="text-[var(--fg-muted)] hover:text-[var(--node)]
                         hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)] transition-all duration-200"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
