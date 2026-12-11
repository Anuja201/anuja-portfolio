import { Award, GraduationCap, Trophy } from 'lucide-react'
import { achievements } from '@/lib/portfolio-data'
import { Reveal, Section, SectionHeader, cardClass } from './primitives'

export function Achievements() {
  return (
    <Section id="achievements" labelledBy="achievements-heading">
      <Reveal>
        <div className="about-logo" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none">
            <circle
              cx="32" cy="27" r="21"
              stroke="#ec4899" strokeWidth="1.8"
            />
            <path
              d="M32 14 L36 23 L46 24 L39 31 L41 41 L32 36 L23 41 L25 31 L18 24 L28 23 Z"
              stroke="#a855f7" strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M23 46 L20 58 L32 52 L44 58 L41 46"
              stroke="#ec4899" strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </Reveal>
      <SectionHeader id="achievements-heading" tag="Achievements & Education" title="Milestones along the way." />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <ul className="grid gap-4 sm:grid-cols-2">
          {achievements.map((a, i) => {
            const Icon = a.kind === 'Hackathon' ? Trophy : Award
            return (
              <li key={a.title} className={a.note ? 'sm:col-span-2' : undefined}>
                <Reveal delay={i * 0.04} className="h-full">
                  <article className={`${cardClass} flex h-full flex-col gap-4 p-6`}>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-9 items-center justify-center rounded-md border border-brand/30 bg-brand/10 text-brand">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {a.kind} · {a.year}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-semibold tracking-tight">{a.title}</h3>
                      <p className="text-sm text-muted-foreground">{a.issuer}</p>
                    </div>
                    {a.note && <p className="text-sm leading-relaxed text-muted-foreground">{a.note}</p>}
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal delay={0.1}>
          <article className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-brand/40 bg-linear-to-br from-brand/15 via-card/70 to-card/70 p-7 shadow-[0_0_30px_rgba(56,189,248,0.12)] backdrop-blur-md">
            <div className="flex flex-col gap-5">
              <span className="inline-flex size-10 items-center justify-center rounded-md bg-brand text-brand-foreground">
                <GraduationCap className="size-5" aria-hidden />
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Education</span>
              <h3 className="text-balance text-2xl font-semibold leading-tight tracking-tight">
                B.Tech in Artificial Intelligence and Data Science
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {"D.K.T.E. Society's Textile & Engineering Institute, Ichalkaranji"}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-4 border-t border-border pt-6">
              <div>
                <dt className="font-mono text-xs text-muted-foreground">Duration</dt>
                <dd className="mt-1 font-medium">2023 – 2027</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground">CGPA</dt>
                <dd className="mt-1 font-medium">
                  <span className="text-2xl text-brand">8.8</span> / 10
                </dd>
              </div>
            </dl>
          </article>
        </Reveal>
      </div>
    </Section>
  )
}
