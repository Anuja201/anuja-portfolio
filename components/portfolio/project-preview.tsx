'use client'

import { AlertTriangle, CheckCircle2, FileText, Folder, ImageIcon, ScanLine, UploadCloud } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Project, ProjectId } from '@/lib/portfolio-data'

function useImageAvailable(src: string) {
  const [available, setAvailable] = useState(false)
  useEffect(() => {
    const img = new Image()
    img.onload = () => setAvailable(img.naturalWidth > 0)
    img.src = src
    return () => {
      img.onload = null
    }
  }, [src])
  return available
}

function ExpenzaMockup() {
  const bars = [45, 70, 38, 88, 60, 76, 52]
  return (
    <div className="flex size-full gap-2 p-2.5 sm:gap-3 sm:p-4">
      <div className="relative flex w-[38%] flex-col gap-1.5 overflow-hidden rounded-md border border-border bg-card p-2 sm:gap-2 sm:p-3">
        <div className="flex items-center gap-1 text-brand">
          <ScanLine className="size-2.5 sm:size-3.5" aria-hidden />
          <span className="font-mono text-[7px] sm:text-[9px]">INVOICE #2041</span>
        </div>
        {[90, 70, 80, 55, 75, 60].map((w, i) => (
          <div key={i} className="flex items-center justify-between gap-1">
            <div className="h-1 rounded-full bg-muted-foreground/30 sm:h-1.5" style={{ width: `${w * 0.6}%` }} />
            <div className="h-1 w-[22%] rounded-full bg-brand/40 sm:h-1.5" />
          </div>
        ))}
        <div className="mt-auto flex items-center justify-between border-t border-border pt-1.5">
          <span className="font-mono text-[7px] text-muted-foreground sm:text-[9px]">TOTAL</span>
          <span className="font-mono text-[8px] font-semibold text-brand-soft sm:text-[10px]">$1,284.50</span>
        </div>
        <div className="absolute inset-x-0 top-[42%] h-px bg-brand shadow-[0_0_12px_3px_rgba(56,189,248,0.55)]" />
      </div>
      <div className="flex flex-1 flex-col gap-2 sm:gap-3">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {[
            ['Travel', '32%'],
            ['Office', '41%'],
            ['Meals', '27%'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-md border border-border bg-card p-1.5 sm:p-2">
              <p className="font-mono text-[6px] uppercase text-muted-foreground sm:text-[8px]">{label}</p>
              <p className="text-[9px] font-semibold text-foreground sm:text-xs">{value}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-1 rounded-md border border-border bg-card p-2 sm:gap-1.5 sm:p-3">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-linear-to-t from-brand-strong/70 to-brand"
              style={{ height: `${h}%`, opacity: i === 3 ? 1 : 0.55 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function CloudMockup() {
  const files = [
    { icon: Folder, name: 'reports' },
    { icon: FileText, name: 'q3.pdf' },
    { icon: ImageIcon, name: 'hero.png' },
    { icon: FileText, name: 'specs.md' },
    { icon: ImageIcon, name: 'logo.svg' },
    { icon: Folder, name: 'assets' },
  ]
  return (
    <div className="flex size-full gap-2 p-2.5 sm:gap-3 sm:p-4">
      <div className="hidden w-[22%] flex-col gap-1.5 rounded-md border border-border bg-card p-2 min-[360px]:flex sm:p-3">
        {['All files', 'Shared', 'Recent', 'Tagged'].map((l, i) => (
          <span
            key={l}
            className={`rounded px-1 py-0.5 font-mono text-[7px] sm:text-[9px] ${i === 0 ? 'bg-brand/15 text-brand-soft' : 'text-muted-foreground'}`}
          >
            {l}
          </span>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2 sm:gap-3">
        <div className="flex items-center gap-2 rounded-md border border-brand/40 bg-brand/10 p-1.5 sm:p-2">
          <UploadCloud className="size-3 shrink-0 text-brand sm:size-4" aria-hidden />
          <div className="flex flex-1 flex-col gap-1">
            <div className="flex justify-between font-mono text-[6px] text-brand-soft sm:text-[8px]">
              <span>dataset.zip → s3://vault</span>
              <span>72%</span>
            </div>
            <div className="h-1 rounded-full bg-background/60">
              <div className="h-full w-[72%] rounded-full bg-linear-to-r from-brand to-brand-strong" />
            </div>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-1.5 sm:gap-2">
          {files.map(({ icon: Icon, name }) => (
            <div
              key={name}
              className="flex flex-col items-center justify-center gap-0.5 rounded-md border border-border bg-card p-1"
            >
              <Icon className="size-3 text-brand sm:size-4" aria-hidden />
              <span className="font-mono text-[6px] text-muted-foreground sm:text-[8px]">{name}</span>
              <span className="hidden rounded-sm bg-brand/10 px-1 font-mono text-[6px] text-brand-soft sm:inline">#tag</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DevPulseMockup() {
  const lines = [
    [12, 30, 20],
    [8, 24],
    [16, 40, 14],
    [16, 22],
    [8, 10],
    [12, 34, 18],
    [16, 28],
    [4],
  ]
  const colors = ['bg-brand/70', 'bg-muted-foreground/40', 'bg-brand-soft/50']
  return (
    <div className="flex size-full gap-2 p-2.5 sm:gap-3 sm:p-4">
      <div className="flex flex-1 flex-col gap-1.5 rounded-md border border-border bg-card p-2 sm:gap-2 sm:p-3">
        {lines.map((segments, i) => (
          <div key={i} className={`flex items-center gap-1 ${i === 3 ? 'rounded-sm bg-amber-400/10 ring-1 ring-amber-400/30' : ''}`}>
            <span className="w-2.5 font-mono text-[6px] text-muted-foreground/60 sm:text-[8px]">{i + 1}</span>
            {segments.map((w, j) => (
              <div key={j} className={`h-1 rounded-full sm:h-1.5 ${colors[(i + j) % 3]}`} style={{ width: `${w}%` }} />
            ))}
          </div>
        ))}
      </div>
      <div className="flex w-[40%] flex-col gap-1.5 rounded-md border border-border bg-card p-2 sm:gap-2 sm:p-3">
        <span className="font-mono text-[7px] uppercase tracking-wider text-brand sm:text-[9px]">AI Review</span>
        <div className="flex items-start gap-1 rounded-sm bg-amber-400/10 p-1">
          <AlertTriangle className="size-2.5 shrink-0 text-amber-400 sm:size-3" aria-hidden />
          <span className="text-[6px] leading-tight text-foreground/80 sm:text-[8px]">Unhandled promise on line 4</span>
        </div>
        <div className="flex items-start gap-1 rounded-sm bg-brand/10 p-1">
          <CheckCircle2 className="size-2.5 shrink-0 text-brand sm:size-3" aria-hidden />
          <span className="text-[6px] leading-tight text-foreground/80 sm:text-[8px]">JWT middleware secure</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-mono text-[6px] text-muted-foreground sm:text-[8px]">Quality</span>
          <span className="font-mono text-[9px] font-semibold text-brand-soft sm:text-xs">92/100</span>
        </div>
      </div>
    </div>
  )
}

const mockups: Record<ProjectId, () => React.JSX.Element> = {
  expenza: ExpenzaMockup,
  'cloud-storage': CloudMockup,
  devpulse: DevPulseMockup,
}

export function ProjectPreview({ project }: { project: Project }) {
  const hasImage = useImageAvailable(project.image)
  const Mockup = mockups[project.id]

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background/80">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-[#f87171]/80" />
          <span className="size-2 rounded-full bg-[#fbbf24]/80" />
          <span className="size-2 rounded-full bg-brand/80" />
        </span>
        <span className="mx-auto truncate rounded-md bg-secondary px-3 py-0.5 font-mono text-[10px] text-muted-foreground">
          {project.previewUrl}
        </span>
        <span className="w-8" aria-hidden />
      </div>
      <div className="relative aspect-video overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12),transparent_70%)]">
        <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
          {hasImage ? (
            // eslint-disable-next-line @next/next/no-img-element -- optional user-supplied screenshot probed at runtime
            <img
              src={project.image}
              alt={`${project.title} interface screenshot`}
              className="size-full object-cover object-top"
            />
          ) : (
            <div role="img" aria-label={`${project.title} interface preview`} className="size-full">
              <Mockup />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
