
import { experience } from '@/lib/portfolio-data'
import { Reveal, Section, SectionHeader, cardClass } from './primitives'


export function QuoteDivider() {
  return (
    <section
      aria-label="Daily inspiration"
      className="quote-divider relative isolate overflow-hidden"
    >
      {/* Ambient background effects */}
      <div className="quote-glow quote-glow-one" aria-hidden="true" />
      <div className="quote-glow quote-glow-two" aria-hidden="true" />
      <div className="quote-grid" aria-hidden="true" />

      <Reveal className="relative z-10 mx-auto max-w-5xl px-5 py-6 text-center md:px-8 md:py-8">
        <figure className="flex flex-col items-center gap-2">

          <span className="quote-label">
            A LITTLE REMINDER
          </span>

          <span className="quote-mark" aria-hidden="true">
            “
          </span>

          <blockquote className="quote-heading">
            Dream it. Learn it. Build it.
          </blockquote>

          <p className="quote-subtitle">
            Every small step creates something extraordinary.
          </p>

          <p className="quote-description">
            Stay curious. Embrace challenges. Learn something new
            every day. Your journey is still being written, so make
            every chapter count.
          </p>

          <figcaption className="quote-footer">
            KEEP GROWING. KEEP CREATING. ✦
          </figcaption>

        </figure>
      </Reveal>
    </section>
  )
}


export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-heading">
      <Reveal>
        <div className="about-logo" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none">
            {/* Pink square */}
            <rect
              x="8"
              y="8"
              width="37"
              height="37"
              stroke="#ec4899"
              strokeWidth="1.8"
            />

            {/* Purple square */}
            <rect
              x="23"
              y="20"
              width="37"
              height="37"
              stroke="#a855f7"
              strokeWidth="1.8"
            />
          </svg>
        </div>
      </Reveal>
      <SectionHeader id="experience-heading" tag="Experience" title="Where I've built & shipped." />

      <ol className="relative flex flex-col gap-6 border-l border-border pl-6 md:pl-10">
        {experience.map((job, i) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden
              className="absolute -left-[29px] top-7 size-2.5 rounded-full border-2 border-background bg-brand ring-1 ring-brand/40 md:-left-[45px]"
            />
            
            <Reveal delay={i * 0.05}>
              <article className={`${cardClass} flex flex-col gap-5 p-6 md:p-8`}>
                <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{job.role}</h3>
                    <p className="text-muted-foreground">{job.company}</p>
                  </div>
                  <span className="w-fit rounded-md border border-brand/20 bg-brand/10 px-2 py-1 font-mono text-xs text-brand-soft">
                    {job.period}
                  </span>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-brand" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
