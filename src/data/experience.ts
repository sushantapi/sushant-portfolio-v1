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
    company: 'KVAS Technologies / Brahos Vazoo Technologies',
    current: true,
    role: 'Software Engineer',
    location: 'Chennai',
    period: 'September 2024 – Present',
    summary: 'Develop and maintain Java and Spring Boot REST APIs and business logic for website accessibility assessment.',
    bullets: [
      'Used Spring Data JPA and Hibernate to persist application data for assessment workflows.',
      'Collaborated with frontend and QA on API integration, testing, debugging, and the V1 release.',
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
    summary: 'Developed Java and Spring Boot microservices and REST APIs for One ABC Health Insurance (client/product: Aditya Birla Capital).',
    bullets: [
      'Contributed to plan recommendation, quotation, proposal, KYC, document upload, payment, and STP/NSTP processing integrations.',
      'Improved API reliability through request validation, centralized exception handling, Jackson JSON processing, and JPA/Hibernate persistence.',
      'Worked with MySQL and Oracle, resolved production defects, and supported Agile sprint and release commitments.',
    ],
    tags: ['Spring Boot', 'REST APIs', 'JPA / Hibernate', 'Oracle'],
  },
]
