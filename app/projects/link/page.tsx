import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { DemoClip } from '@/components/demo-clip'
import { profile } from '@/lib/data'

const DEMO_URL = 'https://link-demo-v2-production.up.railway.app/'

export const metadata: Metadata = {
  title: 'Link: A Networking Companion for Students | Ore Ajibade',
  description:
    'Case study: Link helps students follow through after meeting a recruiter, alumnus or mentor. A working prototype with a public practice demo, an invite only test version and a proposed career center pilot.',
}

const story = [
  {
    title: 'The problem',
    paragraphs: [
      'A good conversation at a career fair can go cold. Students leave with names scattered across notes, messages and LinkedIn. Without a date and a next step, the follow up is easy to put off, and a blank message is often the hardest part for someone new to networking.',
      'I work in University Career Services, which gives me a close view of how students prepare for career fairs and what support they need afterward. Link starts with the smallest useful case: one student following up with one person after one event.',
    ],
  },
  {
    title: 'Who it is for',
    paragraphs: [
      'Students new to networking are the users. University career centers are the likely buyers, because they want to support students after an event and learn whether students follow up. Handshake helps students find events and LinkedIn helps them connect; Link covers the part in between, planning and following through.',
      'The business model to test is a subscription for career centers after a small pilot. Whether anyone will pay is still an open question.',
    ],
  },
  {
    title: 'What I built',
    paragraphs: [
      'Link started as a personal desktop tool in November 2026 and now has three versions. The public practice demo runs on fictional data and needs no account. An invite only version lets testers sign in with Google, each with a separate database. A pilot prototype lets a career center share one event link or QR code after a fair.',
      'The core loop has three steps: save who you met with a short note, pick a follow up date, and open a draft as a starting point. The student copies the message and sends it themselves. Link never sends anything for them and never signs in to LinkedIn.',
    ],
  },
] as const

const testerChanges = [
  {
    lead: 'A calendar, because a tester asked for one.',
    body: 'A tester of the first version struggled to see who was due on which day. That became the requirement for a two week follow up calendar with highlighted days, name previews and a direct path to each check in, shipped in the second version.',
  },
  {
    lead: 'Fewer words on the first screen.',
    body: 'A coworker found the demo overwhelming. I replaced three competing columns with one question and three choices, cutting the visible first screen from 193 words to 60. A later pass added short explanations so new users could predict where each choice led, settling at 69 words, 64 percent below where it started.',
  },
  {
    lead: 'A repeatable retest.',
    body: 'I turned feedback from returning testers into a 10 minute retest: add a contact, schedule a follow up, move through the calendar, and confirm notes survive a refresh.',
  },
] as const

const privacyChoices = [
  'Calendar access is read only, and the Gmail connection reads only names, addresses and dates, never a subject line or message. The two connect separately, so turning one off leaves the other working.',
  'AI is optional. Without it, tracking, drafts, reminders and export all still work. With it, the model can only propose changes; the student confirms before anything is saved.',
  'Private goals, notes and chat are kept out of outgoing drafts by an allowlist, and tests plant recognizable private text to confirm it never reaches the AI request.',
  'Spending stops at $16 a month, with limits of $1 a session and $2 a day. Each call reserves its worst case cost before it runs.',
] as const

const measurement = [
  {
    lead: 'The setup.',
    body: 'One career event. Each participating student records one conversation and picks a follow up date, all inside Link.',
  },
  {
    lead: 'The outcome.',
    body: 'The share of participating students who report completing a follow up within 7 days. Participation, plans made and completions are tracked as separate counts, so a low number can be traced to the step where students dropped off.',
  },
  {
    lead: 'What staff see.',
    body: 'Counts only. Each participant is a five character code, repeat entries are removed, and no student notes leave the student’s device.',
  },
  {
    lead: 'What has to be true first.',
    body: 'Reminders must actually reach students, or the pilot would measure memory instead of Link. Practice spaces last two hours, so a seven day pilot needs longer lived accounts. Nothing has been measured yet, and no campus has approved a pilot.',
  },
] as const

const checks = [
  '816 automated tests pass in GitHub Actions on Linux (Python 3.11 to 3.13) and macOS, along with lint, dependency and workflow security checks.',
  'A browser test covers sign in with invites: an uninvited account is refused, accounts stay separate, and deletion works.',
  'On the hosted app, checks with real Google accounts confirmed the same rules, plus that saved data survives a restart.',
  'Test markers planted in staging requests confirmed the logs captured no typed notes or session cookies.',
  'Browser checks at phone, tablet and laptop widths cover onboarding, drafts, imports, the calendar and settings.',
] as const

const skillBlocks = [
  {
    title: 'Product and user research',
    bullets: [
      'Defined the problem, the first use case and who uses versus who buys.',
      'Turned tester, coworker and mentor feedback into specific requirements and shipped them.',
      'Logged 67 product decisions, each with its reason, build status and test evidence.',
    ],
  },
  {
    title: 'Measurement design',
    bullets: [
      'Chose one pilot outcome and the counts behind it, so a result can be traced to a step.',
      'Named what has to be true before the number means anything (working reminders, accounts that last a week).',
      'Kept claims honest: proposed, not measured; prototype, not business.',
    ],
  },
  {
    title: 'Directing AI coding agents',
    bullets: [
      'Directed Claude Code and Codex, which wrote the code and tests, against written decisions and a testing standard.',
      'Required every bug fix to come with a check that fails without the fix.',
      'Had one agent review another’s work, with GitHub Actions as an independent check.',
    ],
  },
  {
    title: 'Privacy, security and cost control',
    bullets: [
      'Limited Google access to the minimum (read only calendar, Gmail names and dates only).',
      'Kept private notes out of AI requests and proved it with tests.',
      'Capped AI spending with a monthly hard stop and per session and per day limits.',
    ],
  },
] as const

const next = [
  {
    title: 'Make reminders real.',
    body: 'Choose a delivery provider and its cost, so the pilot measures Link rather than memory.',
  },
  {
    title: 'Accounts that last a pilot.',
    body: 'Invite only or event accounts that last at least 14 days, instead of two hour practice spaces.',
  },
  {
    title: 'Settle the approvals first.',
    body: 'Answer the ownership, conflict of interest and research review questions before any campus pilot, with someone other than me approving it.',
  },
  {
    title: 'Faster logging.',
    body: 'Make saving a person take seconds, so logging a conversation never becomes the reason a follow up slips.',
  },
] as const

const tools = [
  'Python',
  'FastAPI',
  'SQLite',
  'JavaScript',
  'Claude API',
  'Google OAuth',
  'Google Calendar API',
  'Gmail API',
  'Playwright',
  'pytest',
  'GitHub Actions',
  'Railway',
  'Claude Code',
  'Codex',
]

function SectionHeading({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <span className="inline-flex w-fit items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-primary">
        <span className="h-px w-6 bg-primary" />
        {eyebrow}
      </span>
      <h2 id={id} className="font-display text-3xl font-medium tracking-[-0.015em] sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}

function LeadList({ items }: { items: readonly { lead: string; body: string }[] }) {
  return (
    <ul className="flex list-disc flex-col gap-3 pl-5 text-muted-foreground">
      {items.map((item) => (
        <li key={item.lead} className="leading-relaxed">
          <span className="font-medium text-foreground">{item.lead}</span> {item.body}
        </li>
      ))}
    </ul>
  )
}

export default function LinkCaseStudyPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to projects
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center font-display text-lg font-medium transition-colors hover:text-primary"
          >
            {profile.name}
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-16">
        {/* Hero */}
        <section className="flex flex-col gap-6" aria-labelledby="link-title">
          <p className="eyebrow !text-foreground">Founder project</p>

          <div className="flex flex-col gap-3">
            <h1
              id="link-title"
              className="font-display text-4xl font-medium leading-[1.02] tracking-[-0.025em] sm:text-5xl md:text-6xl"
            >
              Link: A Networking Companion for Students
            </h1>
            <p className="max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Helping students follow through after meeting a recruiter, alumnus or
              mentor: who to reach out to, what to say, and when.
            </p>
          </div>

          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div className="glass p-4">
              <dt className="eyebrow">Stage</dt>
              <dd className="mt-1.5 leading-relaxed text-foreground">
                Working prototype, Nov 2026 to present. No approved pilot and no
                customers yet.
              </dd>
            </div>
            <div className="glass p-4">
              <dt className="eyebrow">Team</dt>
              <dd className="mt-1.5 leading-relaxed text-foreground">
                Solo founder. Submitted to TiE Atlanta University 2027 on Dec 11,
                2026.
              </dd>
            </div>
            <div className="glass p-4 sm:col-span-2">
              <dt className="eyebrow">My role</dt>
              <dd className="mt-1.5 leading-relaxed text-foreground">
                I defined the problem, set the product direction, turned feedback
                into requirements, made and logged 67 product decisions, designed
                the pilot measure, and accepted each release. I directed AI coding
                agents (Claude Code and Codex) that wrote the code and tests, then
                reviewed the results.
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ExternalLink className="size-4" />
              Try the practice demo
            </a>
            <p className="text-sm text-muted-foreground">
              Fictional data and no sign in. The code is in a
              private repository, available on request.
            </p>
          </div>
        </section>

        {/* Demo */}
        <section className="mt-16 md:mt-24" aria-labelledby="demo-heading">
          <SectionHeading id="demo-heading" eyebrow="Demo" title="Link in 30 seconds" />
          <div className="mt-8 grid items-start gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <DemoClip
              mp4="/projects/link/demo.mp4"
              gif={null}
              poster="/projects/link/demo-poster.jpg"
              caption="Save who you met, pick a date, see who is due, then copy a draft and send it yourself. Fictional contacts."
              portrait
              priority
            />
            <figure className="flex flex-col gap-3">
              <div className="overflow-hidden border border-border bg-background/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/link/home.jpg"
                  alt="Link practice demo Home screen with a reminder to thank a fictional contact and a two week follow up calendar"
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
              </div>
              <figcaption className="text-sm leading-relaxed text-muted-foreground">
                Home opens on one recommended action and the two week follow up
                calendar.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Story */}
        <section className="mt-16 md:mt-24" aria-labelledby="story-heading">
          <SectionHeading id="story-heading" eyebrow="Case study" title="The story" />
          <div className="mt-8 flex max-w-3xl flex-col gap-10">
            {story.map((part) => (
              <div key={part.title} className="flex flex-col gap-3">
                <h3 className="font-display text-2xl font-medium">{part.title}</h3>
                {part.paragraphs.map((p) => (
                  <p key={p} className="leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            ))}

            <div className="flex flex-col gap-3">
              <h3 className="font-display text-2xl font-medium">What testers changed</h3>
              <LeadList items={testerChanges} />
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-display text-2xl font-medium">Privacy and cost choices</h3>
              <ul className="flex list-disc flex-col gap-3 pl-5 text-muted-foreground">
                {privacyChoices.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Measurement */}
        <section className="mt-16 md:mt-24" aria-labelledby="measure-heading">
          <SectionHeading
            id="measure-heading"
            eyebrow="Proposed pilot"
            title="How Link will be measured"
          />
          <div className="mt-8 flex max-w-3xl flex-col gap-6">
            <p className="leading-relaxed text-muted-foreground">
              One event, seven days, one number. The goal is a result a career
              center can trust without seeing any student&apos;s private notes.
            </p>
            <LeadList items={measurement} />
          </div>
        </section>

        {/* Checks */}
        <section className="mt-16 md:mt-24" aria-labelledby="checks-heading">
          <SectionHeading id="checks-heading" eyebrow="Evidence" title="How it was checked" />
          <ul className="mt-8 flex max-w-3xl list-disc flex-col gap-3 pl-5 text-muted-foreground">
            {checks.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section className="mt-16 md:mt-24" aria-labelledby="skills-heading">
          <SectionHeading id="skills-heading" eyebrow="Capabilities" title="Skills this project shows" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {skillBlocks.map((block) => (
              <div key={block.title} className="glass flex flex-col gap-4 p-6">
                <h3 className="font-display text-xl font-medium">{block.title}</h3>
                <ul className="flex list-disc flex-col gap-2.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                  {block.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Next */}
        <section className="mt-16 md:mt-24" aria-labelledby="next-heading">
          <SectionHeading id="next-heading" eyebrow="Roadmap" title="What comes next" />
          <ol className="mt-8 flex max-w-3xl list-decimal flex-col gap-5 pl-5">
            {next.map((item) => (
              <li key={item.title} className="leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">{item.title}</span> {item.body}
              </li>
            ))}
          </ol>
        </section>

        {/* Tools */}
        <section className="mt-16 md:mt-24" aria-labelledby="tools-heading">
          <SectionHeading id="tools-heading" eyebrow="Stack" title="Tools" />
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4">
            {tools.map((tool) => (
              <li key={tool} className="font-mono text-xs text-muted-foreground">
                {tool}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 border-t border-border pt-8 md:mt-24">
          <Link
            href="/#projects"
            className="text-link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary"
          >
            <ArrowLeft className="size-4" />
            Back to all projects
          </Link>
        </div>
      </main>
    </div>
  )
}
