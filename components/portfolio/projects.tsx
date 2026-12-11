
'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { Github } from './brand-icons'
import { projects } from '@/lib/portfolio-data'
import { Section, Reveal } from './primitives'
import { ProjectPreview } from './project-preview'

function ProjectMark() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="mb-3 h-10 w-10"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 4L43 24L5 44V4Z" stroke="#FF2CA8" strokeWidth="1.5" />
      <path d="M17 10L43 24L17 38V10Z" stroke="#A52CFF" strokeWidth="1.5" />
    </svg>
  )
}

export function Projects() {
  const [active, setActive] = useState(0)
  const project = projects[active]

  const linkStyle =
    'inline-flex h-9 items-center justify-center gap-2 rounded-md border border-[#555] px-3 text-xs font-semibold text-white transition-all hover:border-[#ff2ca8] hover:text-[#ff75ca]'

  return (
    <Section id="projects" labelledBy="projects-heading">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <Reveal>
          <ProjectMark />
          <h2
            id="projects-heading"
            className="text-2xl font-bold tracking-tight text-white"
          >
            Projects
          </h2>
        </Reveal>

        {/* Main Project Preview */}
        <Reveal delay={0.1}>
          <div className="group relative mt-7 overflow-hidden rounded-[26px] border border-[#555] bg-[#080808] p-2 sm:p-3">

            <div className="aspect-[16/9] overflow-hidden rounded-[20px] bg-white">
              <ProjectPreview project={project} />
            </div>

            <button
              type="button"
              onClick={() => setActive((active + 1) % projects.length)}
              aria-label="Next project"
              className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#292929]/90 text-white transition hover:bg-[#a52cff] sm:right-5"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </Reveal>

        {/* Project Thumbnail Navigation */}
        <Reveal delay={0.15}>
          <div className="mt-5 flex gap-3 overflow-x-auto rounded-xl border border-[#484848] bg-[#151515] p-2.5">

            {projects.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`View ${item.title}`}
                aria-pressed={active === index}
                className={`relative min-w-[100px] flex-1 overflow-hidden rounded-lg border-2 transition-all ${
                  active === index
                    ? 'border-[#ff2ca8] opacity-100'
                    : 'border-[#444] opacity-60 hover:opacity-100'
                }`}
              >
                <div className="pointer-events-none aspect-video overflow-hidden bg-white">
                  <ProjectPreview project={item} />
                </div>

                <span className="absolute bottom-1 left-1 flex size-5 items-center justify-center rounded bg-[#a52cff] text-[10px] font-bold text-white">
                  {index + 1}
                </span>
              </button>
            ))}

          </div>
        </Reveal>

        {/* Project Details */}
        <Reveal delay={0.2}>
          <div className="mt-8 grid gap-7 md:grid-cols-[220px_1fr] md:gap-12">

            {/* Left Information */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold italic text-white">
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#d0d0d0]">
                {project.tagline}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-[#444] px-2 py-1 text-[11px] text-[#c8c8c8]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Information */}
            <div className="space-y-5">

              <div className="flex flex-wrap gap-2">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-md border border-[#ff2ca8] px-3 text-xs font-semibold text-white transition hover:bg-[#ff2ca8]/15"
                  >
                    <ArrowUpRight className="size-4" />
                    Live
                  </a>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkStyle}
                >
                  <Github className="size-4" />
                  Code
                </a>
              </div>

              <p className="max-w-2xl text-sm leading-relaxed text-[#c5c5c5]">
                {project.summary}
              </p>

              <p className="font-mono text-xs text-[#777]">
                PROJECT {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </p>
            </div>
          </div>
        </Reveal>

      </div>
    </Section>
  )
}
