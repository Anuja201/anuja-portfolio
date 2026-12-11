import { ArrowDown, Download, Mail } from 'lucide-react'
import { Github, Linkedin } from './brand-icons'
import { highlights, profile } from '@/lib/portfolio-data'
import { Glow, Reveal, cardClass, ghostButtonClass, primaryButtonClass } from './primitives'

const socials = [
  { href: profile.github, label: 'GitHub', icon: Github },
  { href: profile.linkedin, label: 'LinkedIn', icon: Linkedin },
  { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate">
      <Glow className="-top-40 left-1/2 size-[900px] -translate-x-1/2" />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="flex flex-col justify-center gap-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 font-mono text-xs text-brand-soft shadow-[0_0_18px_rgba(56,189,248,0.25)]">
                <span className="relative flex size-1.5" aria-hidden>
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-70 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
                </span>
                AI Engineer &amp; Full-Stack Developer
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                id="hero-heading"
                className="text-balance text-[2.1rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
              >
                Building{' '}
                <span className="font-serif font-normal italic text-muted-foreground">
                  intelligent AI systems
                </span>{' '}
                &amp; responsive{' '}
                <span className="font-serif font-normal italic text-muted-foreground">
                  web applications
                </span>
                .
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                {"Hi, I'm "}
                <strong className="font-semibold text-foreground">Anuja Vijay Herwade</strong>
                {' — turning complex data, OCR pipelines, and backend architectures into fast, production-ready web products.'}
              </p>
            </Reveal>
            <Reveal delay={0.15} className="flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className={primaryButtonClass}>
                View Projects
                <ArrowDown className="size-4" aria-hidden />
              </a>
              <a href={profile.resume} download className={ghostButtonClass}>
                <Download className="size-4" aria-hidden />
                Download Resume
              </a>
            </Reveal>
          </div>

          
        </div>
      </div>
    </section>
  )
}
