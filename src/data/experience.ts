export type ExperienceItem = {
  company?: string
  current?: boolean
  role: string
  location?: string
  period: string
  summary: string
  bullets: string[]
  tags: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: 'KVAS Technologies',
    current: true,
    role: 'Software Engineer',
    location: 'Chennai',
    period: 'September 2024 – Present',
    summary: 'Backend development for the Website Accessibility Assessment Platform and Olam B2B E-commerce.',
    bullets: [
      'Developed accessibility assessment APIs, persisted assessment data using Spring Data JPA and Hibernate, and helped support the V1 release.',
      'Maintained Java 7 and Spring e-commerce components and helped migrate legacy Hybris/Spring components to Java 8 and Spring Boot.',
    ],
    tags: ['Java', 'Spring Boot', 'REST APIs', 'JPA / Hibernate'],
  },
  {
    role: 'Professional Upskilling / Technical Learning',
    period: 'April 2024 – August 2024',
    summary: 'Structured learning focused on advanced Java and Java 17, Spring Boot, REST API development, microservices architecture, and SQL and database fundamentals.',
    bullets: ['Practiced data structures and algorithms and studied low-level design and system design fundamentals.'],
    tags: ['Java 17', 'Spring Boot', 'SQL', 'Data Structures and Algorithms', 'System Design'],
  },
  {
    company: 'GAVS Technologies Pvt. Ltd.',
    role: 'Engineer',
    location: 'Chennai',
    period: 'July 2023 – April 2024',
    summary: 'Worked on Java and Spring Boot services and REST APIs for One ABC Health Insurance (client/product: Aditya Birla Capital).',
    bullets: [
      'Implemented request validation, exception handling, and JSON processing. Used JPA and Hibernate for persistence with MySQL and Oracle.',
      'Investigated defects and collaborated with development, QA, and business teams during Agile sprints and releases.',
    ],
    tags: ['Spring Boot', 'REST APIs', 'JPA / Hibernate', 'Oracle'],
  },
]
