import { Metadata } from 'next'
import { createPageMetadata } from '@/lib/site'

export const metadata: Metadata = createPageMetadata(
  'About',
  'Meet Mitko Iliev, a software developer with a React and .NET background, exploring AI agents, intelligent automation, and developer tools through practical projects.',
  '/about',
)
export default function About() {
  return (
    <section className="py-2">
      <h1 className="text-xl italic text-[#e87d7d]">about me</h1>
      <br />
      <p className="text-base leading-relaxed text-muted-foreground">
        My journey into software engineering began in 2023, following a career transition driven by curiosity, problem-solving, and a passion for
        technology.
      </p>
      <br />
      <p className="text-base leading-relaxed text-muted-foreground">
        Since then, I&apos;ve gained professional experience across enterprise software and AI-powered healthcare solutions, contributing to Aduvi,
        a CRM platform serving over 2,000 clients, and View ECG, a healthcare application supporting clinical workflows.
      </p>
      <br />
      <p className="text-base leading-relaxed text-muted-foreground">
        I value clean architecture, thoughtful user experiences, and building systems that remain reliable and maintainable as they evolve.
      </p>
      <br />
      <p className="text-base leading-relaxed text-muted-foreground">
        My interests increasingly revolve around artificial intelligence, autonomous agents, and intelligent automation. Through SylvOps, my
        personal developer tooling project, I&apos;m exploring how AI can transform software development and improve collaboration between humans and
        intelligent systems.
      </p>
      <br />
      <p className="text-base leading-relaxed text-muted-foreground">
        I&apos;m driven by the potential of AI to reshape how we build software, solve complex problems, and interact with technology.
      </p>
    </section>
  )
}
