import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '@/lib/data'
import { getCardThumbnail } from '@/lib/piedmont-media'
import { cn } from '@/lib/utils'
import { DemoClip } from './demo-clip'
import { Section } from './section'
import { YouTubeClip } from './youtube-clip'

export function Projects() {
  const piedmontThumb = getCardThumbnail()

  const featured = projects.filter(p => p.story.order !== undefined).sort((a, b) => a.story.order! - b.story.order!)
  const other = projects.filter(p => p.story.order === undefined)

  return (
    <Section
      id="projects"
      index="01"
      label="Projects"
      title="Why I started"
      intro="There’s always a question I want to answer or a reason I start a project. Sometimes what I find along the way is more interesting than what I was looking for."
    >
      <div className="space-y-14">
        {featured.map(p => <CaseSummary key={p.title} project={p} thumbnail={p.thumbnail} />)}
        <details className="border-y border-border">
          <summary className="cursor-pointer py-5 font-display text-2xl">More projects ({other.length})</summary>
          <div className="space-y-12 pb-8">
            {other.map(p => (
              <CaseSummary key={p.title} project={p}
                thumbnail={p.title === 'The Piedmont Ledger' ? piedmontThumb : p.thumbnail} />
            ))}
          </div>
        </details>
      </div>
    </Section>
  )
}

function CaseSummary({ project: p, thumbnail }: { project: Project; thumbnail?: string | null }) {
  const visual = Boolean(p.youtube || p.video || thumbnail || p.shortPlays)
  return (
    <article className="border-t border-border pt-5">
      <p className="text-sm font-medium text-primary">
        {p.title}
        {p.award && <span> · {p.award}</span>}
      </p>
      <h3 className="mt-2 max-w-2xl text-balance font-display text-2xl leading-tight sm:text-3xl">
        {p.story.title}
      </h3>
      <div className={cn('mt-5 grid gap-6', visual && 'md:grid-cols-2')}>
        <div className="max-w-2xl space-y-3 leading-relaxed">
          <p>{p.story.text}</p>
          {p.story.reflection && <p>{p.story.reflection}</p>}
          {p.role && <p>{p.role}</p>}
          <ProjectLinks project={p} />
        </div>
        {p.shortPlays ? (
          <figure className="self-start bg-primary/5 p-5 text-sm">
            <figcaption className="font-medium">My Spotify plays under 30 seconds</figcaption>
            {p.shortPlays.map(({ period, share }) => (
              <div key={period} className="mt-5">
                <div className="mb-2 flex flex-wrap justify-between gap-1">
                  <span>{period}</span><strong>{share}%</strong>
                </div>
                <div className="h-2 bg-border"><div className="h-full bg-primary" style={{ width: share + '%' }} /></div>
              </div>
            ))}
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              I used short plays as a proxy for skips across 87,748 plays. Times are Eastern.
            </p>
          </figure>
        ) : visual && <Media project={p} thumbnail={thumbnail} />}
      </div>
      <details className="mt-2 text-sm leading-relaxed">
        <summary className="cursor-pointer py-2 font-medium">Tools and project details</summary>
        <div className="max-w-2xl space-y-3 py-3">
          <p className="text-muted-foreground">{p.tags.join(' · ')}</p>
          {p.highlights.length > 0 && !p.shortPlays && (
            <ul className="list-disc pl-5">
              {p.highlights.map(h => <li key={h.label}>{h.metric} {h.label}</li>)}
            </ul>
          )}
          {p.architecture && <p>{p.architecture}</p>}
          {p.validated && <p>{p.validated}</p>}
          {p.measure && <p>{p.measure}</p>}
        </div>
      </details>
    </article>
  )
}

function Media({
  project: p,
  thumbnail,
}: {
  project: Project
  thumbnail?: string | null
}) {
  if (p.youtube) {
    return (
      <div className="overflow-hidden border border-border">
        <YouTubeClip
          id={p.youtube.id}
          title={p.youtube.title}
          poster={p.youtube.poster}
        />
      </div>
    )
  }
  if (p.video) {
    return (
      <DemoClip
        mp4={p.video.mp4}
        gif={null}
        poster={p.video.poster}
        caption={p.video.caption}
        portrait={p.video.portrait}
      />
    )
  }
  if (thumbnail) {
    return (
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnail}
          alt={p.thumbnailAlt ?? p.title}
          width={1280}
          height={720}
          loading="lazy"
          className="aspect-video w-full border border-border object-cover object-top"
        />
      </figure>
    )
  }
  return null
}

function ProjectLinks({ project: p }: { project: Project }) {
  const linkClass =
    'text-link inline-flex min-h-11 items-center gap-1 text-sm font-medium'
  const external = { target: '_blank', rel: 'noopener noreferrer' } as const

  if (!p.detailHref && !p.liveUrl && !p.repoUrl && !p.proofUrl && !p.repoNote) return null

  return (
    <ul className="mt-2 flex flex-wrap gap-x-6">
      {p.detailHref && (
        <li>
          <Link href={p.detailHref} className={linkClass}>
            Case study
            <ArrowUpRight aria-hidden className="size-3.5" />
          </Link>
        </li>
      )}
      {p.liveUrl && (
        <li>
          <a href={p.liveUrl} {...external} className={linkClass}>
            {p.liveLabel ?? 'Live demo'}
            <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </li>
      )}
      {p.proofUrl && (
        <li>
          <a href={p.proofUrl.href} {...external} className={linkClass}>
            {p.proofUrl.label}
            <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </li>
      )}
      {p.repoUrl && (
        <li>
          <a href={p.repoUrl} {...external} className={linkClass}>
            Code
            <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </li>
      )}
      {p.repoNote && !p.repoUrl && (
        <li className="inline-flex min-h-11 items-center text-sm text-muted-foreground">
          Code: {p.repoNote.toLowerCase()}
        </li>
      )}
    </ul>
  )
}
