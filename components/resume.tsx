'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { education, experiences, profile, resume } from '@/lib/data'
import { Section } from './section'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export function Resume() {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocusTo = useRef<HTMLElement | null>(null)
  const [mounted, setMounted] = useState(false)

  // The printable copy is portaled to <body> so print CSS can drop the rest of
  // the page from layout (display: none) instead of leaving blank pages.
  useEffect(() => setMounted(true), [])

  const show = useCallback(() => {
    returnFocusTo.current = document.activeElement as HTMLElement | null
    setOpen(true)
  }, [])

  const hide = useCallback(() => {
    setOpen(false)
    returnFocusTo.current?.focus()
  }, [])

  // Other parts of the page (nav, hero) ask for the preview with this event.
  useEffect(() => {
    window.addEventListener('open-resume', show)
    return () => window.removeEventListener('open-resume', show)
  }, [show])

  // While open: lock scroll, move focus in, keep Tab inside, close on Escape.
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        hide()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const items = dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, hide])

  return (
    <Section
      id="resume"
      compact
      index="06"
      label="Resume"
      title="Read the full story"
      intro="The complete resume, in the page or as a PDF."
    >
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={show}
          className="inline-flex min-h-11 items-center bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Preview resume
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          disabled={!mounted}
          className="inline-flex min-h-11 items-center border border-foreground px-6 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
        >
          Download PDF
        </button>
      </div>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        Download PDF opens your browser&apos;s print dialog. Choose &ldquo;Save as
        PDF&rdquo; as the destination.
      </p>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-dialog-title"
        >
          <div
            aria-hidden
            onClick={hide}
            className="absolute inset-0 bg-foreground/60"
          />
          <div
            ref={dialogRef}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border border-foreground bg-background"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
              <div className="flex flex-col">
                <span
                  id="resume-dialog-title"
                  className="font-display text-lg font-medium"
                >
                  {profile.name}
                </span>
                <span className="eyebrow">
                  {profile.role} · {profile.location}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  disabled={!mounted}
                  className="inline-flex min-h-11 items-center border border-foreground px-4 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
                >
                  Print / Save PDF
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={hide}
                  aria-label="Close resume preview"
                  className="flex size-11 items-center justify-center hover:bg-muted"
                >
                  <X aria-hidden className="size-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              <ResumeBody />
            </div>
          </div>
        </div>
      )}

      {/* Hidden printable copy, shown only when printing */}
      {mounted &&
        createPortal(
          <div id="resume-print" className="hidden">
            <ResumeBody print />
          </div>,
          document.body,
        )}
    </Section>
  )
}

const stripScheme = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '')

function ResumeBody({ print = false }: { print?: boolean }) {
  const body = print ? 'text-[10pt] leading-snug' : 'text-sm leading-relaxed'
  const muted = print ? '' : 'text-muted-foreground'
  return (
    <div className={print ? 'text-black' : ''}>
      <header className="border-b border-border pb-3">
        <h1 className="font-display text-3xl font-medium">{profile.name}</h1>
        <p className={`mt-1 ${body} ${muted}`}>
          {resume.title} · {profile.location}
        </p>
        <p className={`mt-1 text-xs ${muted}`}>
          {profile.phone} · {profile.email} · {stripScheme(profile.linkedin)} ·{' '}
          {stripScheme(profile.github)}
        </p>
      </header>

      <ResumeGroup title="Summary">
        <p className={`${body} ${muted}`}>{resume.summary}</p>
      </ResumeGroup>

      <ResumeGroup title="Education">
        <Row
          left={
            <>
              <span className="font-semibold">{education.school}</span> ·{' '}
              {education.degree}
            </>
          }
          right={education.expected.replace('Expected ', 'Exp. ')}
          body={body}
        />
        <p className={`mt-1 ${body} ${muted}`}>
          <span className="font-medium">Honors: </span>
          {education.honors.join('; ')}
        </p>
        <p className={`mt-0.5 ${body} ${muted}`}>
          <span className="font-medium">Coursework: </span>
          {education.coursework.join(', ')}
        </p>
      </ResumeGroup>

      <ResumeGroup title="Experience">
        <div className="flex flex-col gap-3">
          {experiences.map((e) => (
            <div key={e.company} className="break-inside-avoid">
              <Row
                left={
                  <>
                    <span className="font-semibold">{e.role}</span> · {e.company}{' '}
                    · {e.location}
                  </>
                }
                right={e.period}
                body={body}
              />
              <Bullets items={e.resumePoints ?? e.points} body={body} muted={muted} />
            </div>
          ))}
        </div>
      </ResumeGroup>

      <ResumeGroup title="Projects">
        <div className="flex flex-col gap-2.5">
          {resume.projects.map((p) => (
            <div key={p.title} className="break-inside-avoid">
              <p className={body}>
                <span className="font-semibold">{p.title}</span>
                <span className={muted}> · {p.meta}</span>
              </p>
              <Bullets items={[p.line]} body={body} muted={muted} />
            </div>
          ))}
        </div>
      </ResumeGroup>

      <ResumeGroup title="Skills">
        <div className="flex flex-col gap-1">
          {resume.skills.map((c) => (
            <p key={c.name} className={`${body} ${muted}`}>
              <span className="font-medium text-foreground">{c.name}: </span>
              {c.items}
            </p>
          ))}
        </div>
      </ResumeGroup>
    </div>
  )
}

function Row({
  left,
  right,
  body,
}: {
  left: React.ReactNode
  right: string
  body: string
}) {
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-x-3 ${body}`}>
      <span>{left}</span>
      <span className="numeric whitespace-nowrap font-mono text-xs">{right}</span>
    </div>
  )
}

function Bullets({
  items,
  body,
  muted,
}: {
  items: string[]
  body: string
  muted: string
}) {
  return (
    <ul className="mt-1 flex flex-col gap-0.5">
      {items.map((p) => (
        <li key={p} className={`flex gap-2 ${body} ${muted}`}>
          <span aria-hidden className="shrink-0">•</span>
          {p}
        </li>
      ))}
    </ul>
  )
}

function ResumeGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="mt-4">
      <h2 className="eyebrow mb-1.5 border-b border-border pb-0.5 !text-foreground">
        {title}
      </h2>
      {children}
    </div>
  )
}
