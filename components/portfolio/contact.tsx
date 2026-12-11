'use client'

import { Check, Copy, Send } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { type FormEvent, useState } from 'react'
import { profile } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { Github, Linkedin } from './brand-icons'
import { Glow, Reveal, cardClass, primaryButtonClass } from './primitives'

const topics = ['Hiring', 'Collaboration', 'Just Saying Hi']

const inputClass =
  'w-full rounded-md border border-input bg-background/60 px-3.5 py-2.5 text-sm placeholder:text-muted-foreground/70 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30'

function CopyEmail() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={copy}
        className="group inline-flex w-full items-center justify-between gap-3 rounded-xl border border-brand/40 bg-background/60 px-4 py-3.5 text-left font-mono text-sm transition-[border-color,box-shadow] hover:border-brand hover:shadow-[0_0_25px_rgba(56,189,248,0.25)] sm:w-auto sm:px-5"
      >
        <span className="min-w-0 truncate">{profile.email}</span>
        {copied ? <Check className="size-4 text-brand" aria-hidden /> : <Copy className="size-4 text-muted-foreground group-hover:text-foreground" aria-hidden />}
        <span className="sr-only">Copy email address</span>
      </button>
      <AnimatePresence>
        {copied && (
          <motion.span
            role="status"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-9 left-0 rounded-md bg-primary px-2.5 py-1 font-mono text-xs text-primary-foreground"
          >
            Copied to clipboard
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}

function ContactForm() {
  const [topic, setTopic] = useState(topics[0])
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const subject = `${topic} — from ${name}`
    const body = `${message}\n\n— ${name} (${email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    e.currentTarget.reset()
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <form onSubmit={onSubmit} className={cn(cardClass, 'flex flex-col gap-5 p-6 md:p-8')}>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">{"What's this about?"}</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === topic}
              onClick={() => setTopic(t)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                t === topic ? 'border-brand/60 bg-brand/10 text-foreground' : 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm">
          Your Name
          <input name="name" required autoComplete="name" placeholder="Jane Doe" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          Your Email
          <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={inputClass} />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm">
        Your Message
        <textarea name="message" required rows={4} placeholder="Tell me a bit about your idea or role..." className={cn(inputClass, 'resize-y')} />
      </label>
      <button
        type="submit"
        className={primaryButtonClass}
      >
        {sent ? (
          <>
            <Check className="size-4" aria-hidden /> Opening your email app…
          </>
        ) : (
          <>
            Send Message <Send className="size-4" aria-hidden />
          </>
        )}
      </button>
      <p role="status" className="sr-only">
        {sent ? 'Message prepared in your email app.' : ''}
      </p>
    </form>
  )
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative isolate border-t border-border">
      <Glow className="left-1/2 top-1/3 size-[800px] -translate-x-1/2" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 *:min-w-0 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <Reveal className="h-full">
          <div className="flex h-full flex-col gap-6 rounded-2xl border border-brand/40 bg-linear-to-br from-brand/15 via-card/70 to-card/70 p-6 shadow-[0_0_40px_rgba(56,189,248,0.18)] backdrop-blur-md md:p-8">
          <Reveal>
            <div className="about-logo" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none">
                <rect
                  x="7" y="13" width="50" height="38" rx="2"
                  stroke="#ec4899" strokeWidth="1.8"
                />
                <path
                  d="M8 15 L32 34 L56 15"
                  stroke="#a855f7" strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 49 L24 34 M56 49 L40 34"
                  stroke="#ec4899" strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </Reveal>
            <h2 id="contact-heading" className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
              {"Let's build "}
              <span className="text-gradient">something great.</span>
            </h2>
            <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
              Looking for an AI Engineer or Full-Stack Developer? Copy my email in one click or drop a quick message.
            </p>
            <CopyEmail />
            <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-5" aria-label="Social profiles">
              {[
                { href: profile.github, label: 'github.com/Anuja201', icon: Github },
                { href: profile.linkedin, label: 'linkedin.com/in/anuja-herwade', icon: Linkedin },
              ].map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-md px-1 py-1.5 font-mono text-sm text-muted-foreground transition-colors hover:text-brand-soft"
                  >
                    <Icon className="size-4 shrink-0 text-brand" aria-hidden />
                    <span className="truncate">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          Crafted by <strong className="font-medium text-foreground">Anuja Vijay Herwade</strong> • Built with{' '}
          <strong className="font-medium text-foreground">Next.js, TypeScript &amp; Tailwind CSS</strong>
        </p>
        <p className="font-mono text-xs">{profile.location}</p>
      </div>
    </footer>
  )
}
