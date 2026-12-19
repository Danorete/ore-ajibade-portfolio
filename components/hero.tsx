'use client'

import { ArrowDown } from 'lucide-react'
import { profile } from '@/lib/data'

export function Hero() {
  return (
    <section
      id="about"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-6xl items-center gap-x-10 gap-y-6 px-5 py-10 sm:px-6 md:grid-cols-[1.6fr_1fr] md:py-16 lg:gap-x-20 lg:py-20"
    >
      <div className="flex items-center gap-5">
        <img
          src="/ore-ajibade.png"
          alt="Ore Ajibade"
          className="size-20 shrink-0 rounded-full object-cover object-top md:hidden"
        />
        <div>
          <p className="eyebrow mb-3">{profile.location}</p>
          <h1 id="hero-title" className="font-display text-[clamp(2.4rem,6.7vw,5.75rem)] leading-[1.05] tracking-tight">
            Hi, I’m <span className="text-primary">Ore.</span>
          </h1>
        </div>
      </div>
      <img
        src="/ore-ajibade.png"
        alt="Ore Ajibade"
        width={682}
        height={1024}
        className="hidden aspect-[4/5] w-full max-w-sm justify-self-end rounded-sm object-cover object-top md:col-start-2 md:row-span-2 md:row-start-1 md:block"
      />
      <div className="max-w-xl">
        <p className="text-xl leading-relaxed sm:text-2xl">
          I study Computer Information Systems at Georgia State and work at our career center.
        </p>
        <p className="mt-5 text-base leading-relaxed sm:text-lg">
          I didn’t walk into Career Services until my junior year, and honestly, I just wanted a headshot.
          Now I’m on the other side of that desk. One of my favorite parts of the job is helping
          students figure out what they can do next, especially other CIS students.
        </p>
        <p className="mt-4 leading-relaxed">
          In January 2027, I’ll join KaMin’s financial planning and analysis team as a finance intern.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
          <a href="#projects" className="inline-flex min-h-11 items-center gap-3 bg-primary px-5 text-primary-foreground hover:opacity-85">
            See my projects <ArrowDown aria-hidden size={16} />
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-resume'))}
            className="text-link min-h-11"
          >
            Open résumé
          </button>
          <a href="#contact" className="text-link hidden min-h-11 items-center sm:inline-flex">Get in touch</a>
        </div>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">{profile.status}</p>
      </div>
    </section>
  )
}
