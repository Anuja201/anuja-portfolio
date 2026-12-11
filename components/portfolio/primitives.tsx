'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export const cardClass =
  'surface rounded-2xl transition-[border-color,box-shadow] duration-300 hover:border-brand/50 hover:shadow-[0_0_25px_rgba(56,189,248,0.18)]'

export const primaryButtonClass =
  'inline-flex h-11 items-center justify-center gap-2 rounded-md bg-linear-to-r from-brand to-brand-strong px-5 text-sm font-semibold text-brand-foreground shadow-[0_0_20px_rgba(56,189,248,0.25)] transition-shadow hover:shadow-[0_0_30px_rgba(56,189,248,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

export const ghostButtonClass =
  'surface inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-colors hover:border-brand/50 hover:text-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeader({ tag, title, id }: { tag: string; title: string; id?: string }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-3 md:mb-14">
      <span className="font-mono text-xs uppercase tracking-widest text-brand">{tag}</span>
      <h2 id={id} className="max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
    </Reveal>
  )
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-brand/20 bg-brand/10 px-2 py-1 font-mono text-xs text-brand-soft',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute -z-10 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14),transparent_65%)]',
        className,
      )}
    />
  )
}

export function Section({ id, labelledBy, children }: { id: string; labelledBy: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="relative isolate overflow-x-clip border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">{children}</div>
    </section>
  )
}
