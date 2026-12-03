import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const focus = [
  'Backend Development',
  'REST API Development',
  'Microservices',
  'Authentication & Authorization',
  'Database Persistence',
  'Backend Integration',
  'Automated Testing',
  'Production Support',
]

export function About() {
  return (
    <section id="about" className="section-pad border-t border-slate-200">
      <div className="section-shell">
        <SectionHeading eyebrow="About" title="About Me" />
        <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal>
            <div className="space-y-5 text-base leading-8 text-slate-600 sm:text-lg">
              <p>Java backend developer building enterprise applications with Spring Framework, Spring Boot, REST APIs, and microservices. Experience includes relational persistence with JPA and Hibernate, legacy application migration, API integration, debugging, testing, and release support.</p>
              <p>I'm open to Java Backend Developer roles in Chennai, Bengaluru, and remotely.</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-slate-900">What I focus on</h3>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {focus.map((item) => <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700">{item}</div>)}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
