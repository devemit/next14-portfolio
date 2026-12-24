import { Metadata } from 'next'
import Link from 'next/link'
import ProjectCard from '@/components/project-card'
import ProjectLinks from '@/components/project-links'
import { experiences, featuredProjects, otherProjects } from '@/utils/projects'
import { createPageMetadata } from '@/lib/site'

export const metadata: Metadata = createPageMetadata(
  'Work',
  'Software projects and professional experience by Mitko Iliev, including LexAI legal research, SylvOps developer tooling, and React and .NET applications.',
  '/work',
)

const formatTime = (time: string) => (time.startsWith("'") ? time : time.replace(/^(\d{2})/, "'$1"))

export default function Work() {
  return (
    <main className="space-y-12 pb-4 text-foreground sm:space-y-16">
      <section className="space-y-4" aria-labelledby="experience-heading">
        <h1 id="experience-heading" className="text-xl font-semibold text-[#963f3f] dark:text-[#e87d7d]">
          Experience
        </h1>
        <div className="space-y-6">
          {experiences.map((experience) => (
            <article key={experience.workplace} className="space-y-2">
              <h2 className="text-base font-semibold">
                <Link href={experience.href} className="underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
                  {experience.workplace}
                </Link>
              </h2>
              <p className="flex flex-wrap gap-x-2 text-sm text-foreground/65">
                <span>{experience.position}</span>
                <span>{formatTime(experience.time)}</span>
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">{experience.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-10" aria-label="Featured projects">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </section>

      <section aria-labelledby="other-projects-heading">
        <h2 id="other-projects-heading" className="text-base font-semibold text-[#963f3f] dark:text-[#e87d7d]">
          Other projects
        </h2>
        <ul className="mt-3 divide-y divide-border border-y border-border">
          {otherProjects.map((project) => (
            <li key={project.title} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-6">
              <div className="min-w-0 space-y-1">
                <h3 className="text-base font-medium leading-tight">{project.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              </div>
              <ProjectLinks {...project} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
