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
    id: 'kvas-accessibility-platform',
    name: 'KVAS Accessibility Platform',
    label: 'Professional Project · Accessibility SaaS',
    description: 'Backend engineering for a multi-tenant accessibility SaaS platform using Java 21 and Spring Boot, supporting tenant-scoped APIs, secure endpoints, scan execution, crawler processing, persistence, messaging, and automated testing.',
    cardDescription: 'Multi-tenant accessibility SaaS backend supporting tenant-scoped APIs, secure endpoints, scan execution, crawler processing, persistence, messaging, and automated testing.',
    contribution: 'Contributed to Java 21 and Spring Boot backend services, tenant-scoped REST APIs, Spring Security, OAuth2/JWT, Keycloak service identities, PostgreSQL persistence, RabbitMQ scan execution, crawler processing, JUnit 5, Mockito, Testcontainers, and release readiness.',
    cardContribution: 'Tenant-scoped REST APIs, secure endpoints, PostgreSQL persistence, RabbitMQ workflows, crawler processing, automated testing, and release readiness.',
    technologies: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Spring Security', 'RabbitMQ', 'JPA / Hibernate', 'Flyway', 'OAuth2 / JWT', 'Keycloak', 'JUnit 5', 'Mockito', 'Testcontainers', 'Jsoup', 'Playwright', 'Selenium'],
    engineeringAreas: ['REST APIs', 'Multi-Tenancy', 'Security', 'Scan Workflows'],
    problem: 'Support secure, tenant-scoped accessibility scanning and evaluation workflows across multiple backend services while keeping execution reliable and testable.',
    approach: 'Use focused Spring Boot services, tenant-aware APIs, relational persistence, secure user and service identities, asynchronous messaging, and automated testing for scan-oriented backend workflows.',
    decisions: [
      'Develop tenant-scoped REST APIs for organization, workspace, project, scan, crawler, worker, and rule-evaluation workflows.',
      'Use RabbitMQ, transactional outbox, worker coordination, execution leases, and heartbeat handling for asynchronous scan execution.',
      'Secure user and service endpoints with Spring Security, OAuth2/JWT, Keycloak service identities, role mapping, issuer validation, and audience validation.',
      'Build automated unit and integration coverage with JUnit 5, Mockito, and Testcontainers.',
    ],
    outcome: 'Contributed to a secure and maintainable backend foundation covering API development, persistence, scan processing, security, testing, and accessibility-evaluation workflows.',
    architecture: 'Client → Spring Boot APIs → Domain Services → PostgreSQL / RabbitMQ → Scan & Evaluation Workflows',
    architectureDiagram: [
      [{ label: 'Client', sublabel: 'Web & API consumers' }],
      [{ label: 'Spring Boot APIs', sublabel: 'Tenant-scoped REST endpoints' }],
      [{ label: 'Domain Services', sublabel: 'Org, workspace, scan, crawler, worker' }],
      [
        { label: 'PostgreSQL', sublabel: 'Persistence (JPA / Flyway)' },
        { label: 'RabbitMQ', sublabel: 'Async scan execution + outbox' },
      ],
      [{ label: 'Scan & Evaluation Workflows', sublabel: 'Accessibility rule processing' }],
    ],
    confidentialityNote: 'Professional project case study. Private source code, credentials, internal URLs, customer information, and proprietary implementation details are intentionally excluded.',
  },
  {
    id: 'aditya-birla-health-insurance',
    name: 'Aditya Birla Capital – Health Insurance Super App',
    label: 'Client Project · Health Insurance',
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
    name: 'Olam Group – B2B E-commerce Modernization',
    label: 'Client Project · B2B E-commerce',
    description: 'Backend development and modernization of an enterprise B2B e-commerce platform, including migration from legacy Hybris/traditional Spring components toward Spring Boot microservices.',
    cardDescription: 'Enterprise backend modernization involving migration from legacy Hybris/traditional Spring components toward Spring Boot microservices.',
    contribution: 'Delivered Java backend modules, business logic, Hibernate persistence, and REST APIs; built backend functionality with Spring MVC, Spring JDBC/DAO, Maven, SQL, and Oracle; supported testing, reviews, defects, and production support.',
    cardContribution: 'Java backend development, Spring Boot migration, REST APIs, persistence, testing, code reviews, and production support.',
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'Hibernate', 'Oracle', 'Spring', 'Maven', 'JUnit', 'Git'],
    engineeringAreas: ['Modernization', 'REST APIs', 'Persistence', 'Production Support'],
    problem: 'Modernize and maintain a B2B e-commerce backend while moving functionality away from legacy Hybris and traditional Spring components.',
    approach: 'Develop Java backend modules and REST APIs, contribute to Spring Boot migration work, use Hibernate with Oracle for persistence, and support application quality through testing and reviews.',
    decisions: [
      'Translate business requirements into backend modules and maintainable business logic.',
      'Contribute to migration of backend functionality toward Spring Boot services.',
      'Use Hibernate and Oracle for enterprise application data access.',
      'Support unit testing, peer reviews, defect resolution, and production stability.',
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
]
