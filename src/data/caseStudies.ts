import type { DiagramRow } from '../components/ArchitectureDiagram'

export type CaseStudy = {
  id: string
  name: string
  label: string
  description: string
  cardDescription: string
  contribution: string
  cardContribution: string
  technologies: string[]
  engineeringAreas: string[]
  problem: string
  approach: string
  decisions: string[]
  outcome: string
  architecture: string
  architectureDiagram: DiagramRow[]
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
    id: 'aditya-birla-health-insurance',
    name: 'One ABC Health Insurance',
    label: 'GAVS Technologies Pvt. Ltd. · Client/Product: Aditya Birla Capital',
    description: 'Enterprise backend development for health-insurance workflows using Spring Boot microservices, REST APIs, JPA/Hibernate persistence, validation, JSON processing, and relational database integrations.',
    cardDescription: 'Enterprise backend development for policy, claims, customer servicing, digital buying, KYC, document upload, payment, and STP/NSTP workflows.',
    contribution: 'Developed Spring Boot microservices and REST APIs, translated requirements into backend functionality, worked with JPA/Hibernate, MySQL, Oracle, Jackson JSON processing, validation, exception handling, production defects, and Agile release delivery.',
    cardContribution: 'REST APIs, backend business logic, JPA/Hibernate persistence, validation, JSON processing, production defect resolution, and sprint delivery.',
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'JPA / Hibernate', 'MySQL', 'Oracle', 'Jackson', 'JSON', 'JUnit', 'Maven', 'Git'],
    engineeringAreas: ['API Development', 'Persistence', 'Validation', 'Production Support'],
    problem: 'Deliver reliable backend services for health-insurance customer, policy-servicing, claims-related, and digital buying workflows.',
    approach: 'Implement Spring Boot microservices and REST APIs backed by JPA/Hibernate persistence, relational databases, request validation, structured exception handling, and JSON processing.',
    decisions: [
      'Translate policy management, claims processing, customer servicing, and digital buying requirements into REST endpoints.',
      'Contribute to plan recommendation, quotation, proposal, KYC, document upload, payment, and STP/NSTP processing integrations.',
      'Use JPA/Hibernate with MySQL and Oracle for application persistence.',
      'Improve API reliability through request validation and centralized exception handling.',
    ],
    outcome: 'Contributed to enterprise backend services supporting health-insurance customer and digital buying workflows while improving application stability through backend development and production support.',
    architecture: 'Client Journeys → Spring Boot Microservices → REST APIs → JPA / Hibernate → MySQL / Oracle',
    architectureDiagram: [
      [{ label: 'Client Journeys', sublabel: 'Policy, claims, digital buying' }],
      [{ label: 'Spring Boot Microservices', sublabel: 'Business logic & orchestration' }],
      [{ label: 'REST APIs', sublabel: 'Validation & exception handling' }],
      [{ label: 'JPA / Hibernate', sublabel: 'ORM persistence layer' }],
      [
        { label: 'MySQL', sublabel: 'Application data' },
        { label: 'Oracle', sublabel: 'Enterprise data' },
      ],
    ],
  },
  {
    id: 'olam-ecommerce-modernization',
    name: 'Olam B2B E-commerce Migration',
    label: 'Client: Olam Group',
    description: 'Backend modernization of a B2B e-commerce application, moving legacy Hybris and Spring components toward Spring Boot microservices.',
    cardDescription: 'Enterprise backend modernization involving migration from legacy Hybris/traditional Spring components toward Spring Boot microservices.',
    contribution: 'Contributed to the migration of backend functionality toward Spring Boot services and worked on REST API integration and Oracle-backed persistence.',
    cardContribution: 'Spring Boot migration, REST API integration, and Oracle-backed persistence.',
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'Hibernate', 'Oracle', 'Spring', 'Maven', 'JUnit', 'Git'],
    engineeringAreas: ['Modernization', 'REST APIs', 'Persistence', 'Production Support'],
    problem: 'Modernize and maintain a B2B e-commerce backend while moving functionality away from legacy Hybris and traditional Spring components.',
    approach: 'Develop Java backend modules and REST APIs, contribute to Spring Boot migration work, use Hibernate with Oracle for persistence, and support application quality through testing and reviews.',
    decisions: [
      'Translate business requirements into backend modules and maintainable business logic.',
      'Contribute to migration of backend functionality toward Spring Boot services.',
      'Use Hibernate and Oracle for enterprise application data access.',
    ],
    outcome: 'Contributed to modernization and maintenance of a B2B e-commerce backend while supporting migration, feature development, testing, defect resolution, and production stability.',
    architecture: 'B2B Application → Java / Spring Boot Services → REST APIs → Hibernate → Oracle',
    architectureDiagram: [
      [{ label: 'B2B Application', sublabel: 'Buyer / seller portal' }],
      [{ label: 'Java / Spring Boot Services', sublabel: 'Modernized from legacy Hybris' }],
      [{ label: 'REST APIs', sublabel: 'Business modules & logic' }],
      [{ label: 'Hibernate', sublabel: 'ORM persistence layer' }],
      [{ label: 'Oracle', sublabel: 'Enterprise database' }],
    ],
  },
  {
    id: 'olam-ecommerce-development',
    name: 'Olam B2B E-commerce Development',
    label: 'Client: Olam Group',
    description: 'Java backend development for a B2B e-commerce application.',
    cardDescription: 'Backend modules and business logic for a B2B e-commerce application, using Spring, REST APIs, Hibernate, and Oracle.',
    contribution: 'Developed Java backend functionality and REST APIs, implemented business logic and Hibernate persistence with Oracle, and supported unit testing and defect resolution.',
    cardContribution: 'Java business logic, REST API development, Hibernate and Oracle integration, and testing.',
    technologies: ['Java', 'Spring', 'Spring Boot', 'REST APIs', 'Hibernate', 'Oracle'],
    engineeringAreas: ['Backend Development', 'API Development', 'Persistence', 'Testing'],
    problem: 'Implement backend functionality for B2B e-commerce workflows.',
    approach: 'Expose backend operations via REST APIs and persist application data with Hibernate and Oracle.',
    decisions: [
      'Implement business logic in Java and Spring backend modules.',
      'Use REST APIs for backend integration and Hibernate for relational persistence.',
    ],
    outcome: 'Contributed backend functionality and supported testing and defect resolution.',
    architecture: 'REST APIs → Java / Spring Backend → Hibernate → Oracle',
    architectureDiagram: [
      [{ label: 'REST APIs' }],
      [{ label: 'Java / Spring Backend', sublabel: 'Business logic' }],
      [{ label: 'Hibernate / Oracle', sublabel: 'Relational persistence' }],
    ],
  },
]
