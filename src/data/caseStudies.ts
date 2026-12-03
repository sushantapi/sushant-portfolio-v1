import type { DiagramRow } from '../components/ArchitectureDiagram'

export type CaseStudy = {
  id: string
  name: string
  label: string
  description?: string
  cardDescription: string
  contribution?: string
  cardContribution: string
  technologies: string[]
  engineeringAreas?: string[]
  problem?: string
  approach?: string
  decisions: string[]
  outcome?: string
  architecture?: string
  architectureDiagram?: DiagramRow[]
  confidentialityNote?: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'applymate-ai',
    name: 'ApplyMate AI',
    label: 'Personal Product · Job Search Platform',
    description: 'A human-guided job search and application management platform covering candidate profiles, resume versioning, job analysis, match insights, version-specific draft approval, and application tracking.',
    cardDescription: 'A candidate-first workspace for job discovery, evidence-based matching, application draft review, and follow-up tracking.',
    contribution: 'Designed and built a Java 21 / Spring Boot modular backend, PostgreSQL schema and Flyway migrations, JWT authentication, private resume storage and parsing, deterministic job analysis and matching, version-aware application approval, candidate preference inputs, and a responsive React + TypeScript client.',
    cardContribution: 'Product design, backend and API development, PostgreSQL persistence, React application, security, and human-approved application workflow.',
    technologies: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Flyway', 'Spring Security', 'JWT', 'Apache Tika', 'Hibernate'],
    engineeringAreas: ['Full-Stack Product', 'Authentication', 'Matching', 'Approval Workflows'],
    problem: 'Job seekers often split their information and follow-ups across disconnected tools, while match scores can obscure what is known, unknown, or actually supported by a candidate’s profile.',
    approach: 'Keep candidate facts editable and attributable, show job-match evidence as a review signal, bind approvals to exact draft versions, and track candidate-reported application outcomes.',
    decisions: [
      'Require explicit candidate approval for each version of an application draft.',
      'Use owner-scoped APIs and JWT authentication for profile, resume, preferences, and application data.',
      'Store resumes privately and keep parsing results available for transparent matching inputs.',
      'Prepare a manual employer-page handoff; the app does not fill or submit external application forms.',
    ],
    outcome: 'The local product includes the backend API and a responsive React workflow for account access, profile and resume management, job matching, draft approvals, and application tracking. Public deployment is still being prepared.',
    architecture: 'React + TypeScript → Spring Boot REST APIs → Candidate & Job Services → PostgreSQL + Private Resume Storage',
    architectureDiagram: [
      [{ label: 'React + TypeScript', sublabel: 'Responsive candidate workspace' }],
      [{ label: 'Spring Boot REST API', sublabel: 'JWT authentication · owner-scoped APIs' }],
      [
        { label: 'Candidate services', sublabel: 'Profile · resume · preferences' },
        { label: 'Job workflows', sublabel: 'Matching · approval · tracking' },
      ],
      [
        { label: 'PostgreSQL', sublabel: 'Flyway · Hibernate · JSONB' },
        { label: 'Private storage', sublabel: 'Resume files · Apache Tika' },
      ],
    ],
  },
  {
    "id": "website-accessibility-assessment",
    "name": "Website Accessibility Assessment Platform",
    "label": "KVAS Technologies",
    "cardDescription": "Backend development for website accessibility assessment workflows.",
    "cardContribution": "Developed and maintained Java and Spring Boot REST APIs and business logic for website accessibility assessments.",
    "technologies": [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Spring Data JPA",
      "Hibernate",
      "Relational Database"
    ],
    "decisions": [
      "Developed and maintained Java and Spring Boot REST APIs and business logic for website accessibility assessments.",
      "Managed assessment data and workflows in a relational database using Spring Data JPA and Hibernate.",
      "Collaborated with frontend and QA on API integration, testing, debugging, and V1 release support."
    ]
  },
  {
    "id": "olam-ecommerce-modernization",
    "name": "Olam B2B E-commerce",
    "label": "KVAS Technologies · Client: Olam Group",
    "cardDescription": "Backend development and migration of a B2B e-commerce application, including modernization of a legacy Hybris/Spring application.",
    "cardContribution": "Maintained backend components, business logic, and REST APIs using Java 7 and Spring (Spring Web and Spring MVC).",
    "technologies": [
      "Java 7",
      "Java 8",
      "Spring",
      "Spring Web",
      "Spring Boot",
      "Spring MVC",
      "Spring Cloud",
      "Spring JDBC",
      "Spring DAO",
      "Hibernate",
      "REST APIs",
      "JAX-RS",
      "Oracle",
      "SQL",
      "Maven",
      "Git",
      "Multithreading"
    ],
    "decisions": [
      "Maintained backend components, business logic, and REST APIs using Java 7 and Spring (Spring Web and Spring MVC).",
      "Migrated legacy Hybris/Spring components to Java 8 and Spring Boot. Used REST APIs, JAX-RS, and Spring Cloud for service development and integration.",
      "Used Spring JDBC, Spring DAO, Hibernate, Oracle, and SQL for persistence. Managed builds with Maven and version control with Git, and used Java multithreading where required."
    ]
  },
  {
    "id": "aditya-birla-health-insurance",
    "name": "One ABC Health Insurance",
    "label": "GAVS Technologies Pvt. Ltd. · Client/Product: Aditya Birla Capital",
    "cardDescription": "Backend development for a digital health insurance application.",
    "cardContribution": "Worked on Java and Spring Boot services and REST APIs supporting digital health insurance workflows.",
    "technologies": [
      "Java",
      "Spring Boot",
      "REST APIs",
      "JPA",
      "Hibernate",
      "MySQL",
      "Oracle"
    ],
    "decisions": [
      "Worked on Java and Spring Boot services and REST APIs supporting digital health insurance workflows.",
      "Implemented request validation, exception handling, and JSON processing. Used JPA and Hibernate for persistence with MySQL and Oracle.",
      "Investigated defects and collaborated with development, QA, and business teams during Agile sprints and releases."
    ]
  },
]
