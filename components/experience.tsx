import { experiences } from '@/lib/data'
import { Section } from './section'

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title="Where I’ve worked"
    >
      <ol className="border-b border-border">
        {experiences.map((exp) => (
          <li
            key={exp.company}
            className="grid gap-4 border-t border-border py-8 first:border-t-0 first:pt-0 md:grid-cols-[10.5rem_1fr] md:gap-8"
          >
            <div className="numeric font-mono text-xs leading-relaxed text-muted-foreground">
              <p>{exp.period}</p>
              <p className="mt-1">{exp.location}</p>
            </div>

            <div>
              <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.01em]">
                {exp.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">
                {exp.company}
              </p>

              <p className="mt-3 max-w-xl leading-relaxed">{exp.reflection}</p>
              {exp.points.length > 1 && (
                <details className="mt-3 text-sm leading-relaxed">
                  <summary className="cursor-pointer py-2 font-medium">Responsibilities and results</summary>
                  <ul className="mt-2 list-disc space-y-2 pl-5">
                    {exp.points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                </details>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
