
'use client'

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Braces,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react'
import { Section, Reveal } from './primitives'

const categories = [
  'Frontend',
  'Backend',
  'DevOps',
  'Databases',
  'Cloud',
  'Other',
] as const

type Category = (typeof categories)[number]

type Skill = {
  name: string
  icon: typeof Code2
}

const skillGroups: Record<Category, Skill[]> = {
  Frontend: [
    { name: 'React', icon: Code2 },
    { name: 'JavaScript', icon: Braces },
    { name: 'HTML5', icon: Code2 },
    { name: 'CSS3', icon: Layers3 },
    { name: 'Tailwind CSS', icon: Layers3 },
  ],

  Backend: [
    { name: 'Python', icon: Code2 },
    { name: 'Java', icon: Code2 },
    { name: 'Flask', icon: Server },
    { name: 'FastAPI', icon: Server },
    { name: 'Node.js', icon: Terminal },
    { name: 'Express.js', icon: Server },
    { name: 'Spring Boot', icon: Server },
    { name: 'REST APIs', icon: Braces },
    { name: 'JWT Authentication', icon: Wrench },
  ],

  DevOps: [
    { name: 'Git', icon: GitBranch },
    { name: 'GitHub', icon: GitBranch },
    { name: 'Docker', icon: Layers3 },
    { name: 'Postman', icon: Wrench },
  ],

  Databases: [
    { name: 'MySQL', icon: Database },
    { name: 'MongoDB', icon: Database },
    { name: 'SQL', icon: Database },
  ],

  Cloud: [
    { name: 'AWS S3', icon: Cloud },
  ],

  Other: [
    { name: 'Machine Learning', icon: Sparkles },
    { name: 'OCR', icon: Sparkles },
    { name: 'NLP Fundamentals', icon: Sparkles },
    { name: 'AI Applications', icon: Sparkles },
    { name: 'C', icon: Code2 },
    { name: 'C# (Basic)', icon: Code2 },
  ],
}

function OverlappingCircles() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 76 48"
      className="mb-5 h-12 w-[76px] overflow-visible"
    >
      <circle
        cx="26"
        cy="24"
        r="22"
        fill="none"
        stroke="#ff2ca8"
        strokeWidth="1.7"
      />

      <circle
        cx="50"
        cy="24"
        r="22"
        fill="none"
        stroke="#a52cff"
        strokeWidth="1.7"
      />
    </svg>
  )
}

export function Skills() {
  const [activeCategory, setActiveCategory] =
    useState<Category>('Frontend')

  const visibleSkills = useMemo(
    () => skillGroups[activeCategory],
    [activeCategory]
  )

  return (
    <Section id="skills" labelledBy="skills-heading">
      <div className="mx-auto max-w-6xl">

        {/* Heading and Circle Design */}
        <Reveal>
          <OverlappingCircles />

          <h2
            id="skills-heading"
            className="text-3xl font-semibold tracking-tight md:text-[34px]"
          >
            My Skills
          </h2>
        </Reveal>

        {/* Introduction */}
        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(220px,0.85fr)_minmax(0,1.65fr)] md:gap-12">

          <Reveal>
            <h3 className="text-lg font-semibold tracking-tight">
              I build things for people
            </h3>

            <p className="mt-1 font-serif text-lg italic text-muted-foreground">
              I can Design, Develop, Deploy
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="max-w-2xl space-y-5 text-[15px] leading-6 text-muted-foreground">
              <p>
                I enjoy building practical applications with Python,
                JavaScript and modern web technologies. My focus is on
                creating useful, reliable solutions that bring together
                thoughtful interfaces and backend development.
              </p>

              <p>
                I also explore AI and machine learning, including OCR
                and NLP concepts, to make applications smarter and
                solve real-world problems.
              </p>
            </div>
          </Reveal>

        </div>

        {/* Skills Categories */}
        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-[minmax(220px,0.85fr)_minmax(0,1.65fr)] md:gap-12">

          <div className="flex items-center gap-3 text-lg font-semibold">
            <span>Skills</span>
            <ArrowRight
              className="size-5 text-muted-foreground"
              aria-hidden
            />
          </div>

          <div
            className="flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="Skill categories"
          >
            {categories.map((category) => {
              const selected = activeCategory === category

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    selected
                      ? 'bg-foreground text-background'
                      : 'bg-secondary text-foreground hover:bg-secondary/75'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          {/* Work Stack */}
          <div className="flex items-center gap-3 text-lg font-semibold">
            <span>Work Stack</span>

            <ArrowRight
              className="size-5 text-muted-foreground"
              aria-hidden
            />
          </div>

          <div
            role="tabpanel"
            aria-label={`${activeCategory} skills`}
            className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-4"
          >
            {visibleSkills.map(({ name, icon: Icon }) => (
              <div
                key={name}
                className="flex min-w-0 items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon
                  className="size-[17px] shrink-0 text-muted-foreground/75"
                  strokeWidth={1.8}
                  aria-hidden
                />

                <span className="truncate">
                  {name}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </Section>
  )
}
