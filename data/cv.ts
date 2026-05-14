export type DetailItem = {
  id: string
  kind: 'Experience' | 'Project'
  title: string
  eyebrow?: string
  meta: string
  description: string
  bullets: string[]
  tech: string[]
  link?: string
}

export const navItems = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
]

export const experiences: DetailItem[] = [
  {
    id: 'financial-house',
    kind: 'Experience',
    title: 'Python Software Engineer',
    eyebrow: 'Financial House Ltd.',
    meta: 'Mar 2023 — Present • London, UK (Hybrid)',
    description:
      'Backend engineer focused on production-grade fintech infrastructure, payment systems, fraud prevention, crypto/fiat operations, and high-reliability transaction platforms.',
    bullets: [
      "Built white-label SaaS fintech products including crypto/fiat exchange platforms, mobile e-wallet applications, fraud prevention systems, and bank transfer infrastructures.",
      "Developed Python/FastAPI backend services and real-time APIs for hosted checkout systems, merchant/admin operational panels, KYC onboarding workflows, and financial transaction platforms using REST and WebSocket architectures.",
      "Implemented real-time transaction lifecycle workflows including PSP integrations, payment processing, IPN handling, crypto operations, settlement pipelines, and merchant risk management flows.",
      "Contributed to the migration of a legacy Kotlin-based fraud detection system to FastAPI, improving maintainability and enabling faster iteration on merchant-specific fraud prevention rules.",
      "Worked on high-reliability financial systems processing over £1B in annual transaction volume, focusing on operational stability, transaction integrity, and zero-downtime operations.",
      "Reduced response times and database load through SQL optimisation, Redis caching strategies, batch-processing workflows, and backend performance improvements across multiple production fintech systems.",
      "Built a forecasting pipeline using Facebook Prophet to predict daily bank deposit volumes from historical transaction data, supporting operational planning and business insights."
    ],
    tech: [
      'Python',
      'FastAPI',
      'Flask',
      'SQLAlchemy',
      'Pydantic',
      'Redis',
      'PostgreSQL',
      'MySQL',
      'Docker',
      'Kubernetes',
      'AWS',
      'SQS',
      'S3',
      'KMS',
      'CloudWatch',
      'REST API',
      'WebSocket'
    ]
  },
  {
    id: 'evam',
    kind: 'Experience',
    title: 'Java Software Engineer',
    eyebrow: 'EVAM',
    meta: 'Jan 2022 — Sep 2022 • Istanbul, Turkey (Remote)',
    description:
      'Worked on enterprise SaaS CRM and customer engagement platforms delivering real-time communication infrastructure for banking and telecommunications clients.',
    bullets: [
      'Developed backend services and customer-specific enterprise workflows for large-scale CRM and customer engagement systems used across 100+ countries.',
      'Built custom backend features supporting real-time SMS, email, and push notification campaign automation workflows.',
      'Worked on high-volume event-driven systems processing large-scale customer communication events using Kafka, Redis, Elasticsearch, and PostgreSQL.',
      'Implemented client-specific integrations, business rules, and backend performance improvements for enterprise communication infrastructures.',
      'Supported enterprise customers with product configuration, troubleshooting, and custom development requirements.'
    ],
    tech: [
      'Java',
      'Spring Boot',
      'Kafka',
      'Redis',
      'Elasticsearch',
      'PostgreSQL',
      'AWS',
      'REST API'
    ]
  },
  {
    id: 'han-group',
    kind: 'Experience',
    title: 'Backend Engineer',
    eyebrow: 'Han Group / PartTimeJet',
    meta: 'Jan 2021 — Jan 2022 • Turkey (Remote)',
    description: 'Built backend systems for an HRTech platform supporting recruitment workflows, wallet operations, and financial processes across web and mobile applications.',

    bullets: [
      'Developed Python/FastAPI backend services for job postings, candidate applications, employer workflows, onboarding processes, and operational management systems.',

      'Implemented wallet and payment infrastructures enabling employers to fund contracts, manage platform balances, and process worker payout workflows.',

      'Built backend APIs supporting web/mobile applications, admin panels, employer dashboards, and operational tooling.',

      'Integrated RabbitMQ-based asynchronous workflows for notifications, job application events, and background processing operations.',

      'Contributed to scalable cloud-based infrastructure using FastAPI, PostgreSQL, Redis, Docker, AWS, and Cloudflare services.'
    ],

    tech: [
      'Python',
      'FastAPI',
      'RabbitMQ',
      'PostgreSQL',
      'Redis',
      'AWS',
      'Docker',
      'Cloudflare'
    ]
  },
  {
    id: 'Freelance-projects',
    kind: 'Experience',
    title: 'Software Developer',
    eyebrow: 'Freelance',
    meta: '2020 — 2021 • Ankara, Turkey (Remote)',

    description:
      'Worked on freelance and independent software projects while studying Computer Engineering, focusing on backend systems, mobile applications, and early-stage product development.',

    bullets: [
      'Developed mobile applications using Flutter while providing technical tutoring and freelance software development services.',
      'Contributed to the development of a group-buying e-commerce platform focused on collective purchasing power and social commerce workflows.',
      'Built backend services and APIs using Python, FastAPI, Flask, and Java Spring Boot across multiple independent projects.',
      'Gained hands-on experience in API development, database design, mobile-first product development, and cloud-based deployment workflows.'
    ],

    tech: [
      'Flutter',
      'Dart',
      'PostgreSQL',
      'AWS',
      'Docker',
    ]
  }
]

export const projects: DetailItem[] = [
  {
    id: 'evopayd',
    kind: 'Project',
    title: 'EvoPayd / MongaPay',
    eyebrow: 'FinTech',
    meta: 'White-label Crypto/Fiat Exchange SaaS • 2024 — Present',
    description:
      'White-label SaaS fintech platform powering multiple branded crypto/fiat exchange products through shared infrastructure, merchant-specific configurations, and hosted payment experiences.',
    bullets: [
      'Developed Python/FastAPI backend services for crypto/fiat exchange workflows, merchant configuration management, hosted checkout experiences, and operational admin tooling.',
      'Implemented transaction lifecycle flows covering KYC onboarding, payment processing, crypto operations, settlement workflows, and external financial service integrations.',
      'Built backend systems supporting multiple branded fintech products through shared APIs, merchant-specific settings, configurable business flows, and white-label infrastructure.',
      'Worked with REST APIs, Redis caching, SQLAlchemy, Pydantic, PostgreSQL/MySQL, Docker, Kubernetes, and AWS-based production environments.'
    ],
    tech: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'Pydantic',
      'Redis',
      'PostgreSQL',
      'MySQL',
      'Docker',
      'Kubernetes',
      'AWS',
      'REST API'
    ],
    link: 'https://evopayd.com'
  },
  {
    id: 'api-exception',
    kind: 'Project',
    title: 'APIException',
    eyebrow: 'Open Source',
    meta: 'FastAPI Developer Tool • 2025 — Present',
    description:
      'Open-source FastAPI exception handling library for standardised API error responses and production-ready backend workflows.',
    bullets: [
      'Created and maintained a developer-focused exception handling library for FastAPI applications.',
      'Reached 60K+ downloads and 250+ GitHub stars within the FastAPI ecosystem.',
      'Featured in Python Weekly and highlighted by Tryolabs as a suggested Python library of 2025.',
      'Designed reusable abstractions for structured error handling, validation management, and clean API response patterns.'
    ],
    tech: ['Python', 'FastAPI', 'Open Source', 'API Design', 'Developer Tooling'],
    link: 'https://github.com/akutayural/APIException'
  },
  {
    id: 'smart-cv',
    kind: 'Project',
    title: 'AI Smart CV / Digital Twin',
    eyebrow: 'Applied AI',
    meta: 'AI Portfolio / RAG / Scheduling • 2026',
    description:
      'AI-powered personal digital twin that answers recruiter and technical interviewer questions about experience, projects, skills, role fit, and visa/work eligibility.',
    bullets: [
      'Built conversational AI workflows using FastAPI, LangGraph, OpenAI APIs, contextual memory, and retrieval-augmented generation.',
      'Implemented real-time SSE streaming, intent routing, conversation state management, and output guardrails.',
      'Developed AI-driven meeting scheduling with Google Calendar integration, natural-language slot extraction, and confirmation flows.',
      'Designed the full-stack product using Next.js frontend, FastAPI backend, Qdrant vector search, and production-oriented AI orchestration.'
    ],
    tech: ['FastAPI', 'LangGraph', 'OpenAI API', 'Next.js', 'Qdrant', 'RAG', 'SSE', 'Google Calendar API', 'MCP'],
    link: 'https://github.com/akutayural/kutay-smart-cv-backend'
  },
  {
    id: 'parttimejet',
    kind: 'Project',
    title: 'PartTimeJet',
    eyebrow: 'HRTech',
    meta: 'Recruitment / Wallet Platform • 2021 — 2022',
    description:
      'HRTech platform enabling employers to publish part-time jobs, manage recruitment workflows, communicate with candidates, and process worker payouts.',
    bullets: [
      'Built FastAPI backend services for job postings, candidate applications, employer workflows, admin operations, and wallet-related processes.',
      'Implemented payment and wallet infrastructure allowing employers to fund jobs and workers to withdraw earnings after completed work.',
      'Developed backend APIs supporting web, Android, and iOS applications across recruitment and financial workflows.',
      'Integrated asynchronous workflows for notifications, application processing, and background operations.'
    ],
    tech: ['Python', 'FastAPI', 'RabbitMQ', 'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Cloudflare'],
    link: 'https://parttimejet.com/'
  },
  {
    id: 'hofi',
    kind: 'Project',
    title: 'HOFI E-Wallet',
    eyebrow: 'Payments',
    meta: 'Mobile E-wallet / Payments • 2023 — 2024',
    description:
      'Mobile e-wallet platform supporting user onboarding, KYC verification, deposits, withdrawals, card-related flows, and merchant/admin operations.',
    bullets: [
      'Developed FastAPI backend services powering Android/iOS wallet applications, admin panels, and merchant-facing web panels.',
      'Implemented wallet workflows including deposits, withdrawals, PSP redirects, IPN callback handling, and transaction state management.',
      'Integrated Sumsub-based KYC onboarding and external financial service providers for payment and card-related operations.',
      'Supported multiple branded wallet products through shared backend infrastructure and configuration-driven product flows.'
    ],
    tech: ['Python', 'FastAPI', 'MySQL', 'Redis', 'Docker', 'AWS S3', 'AWS SQS', 'WebSocket', 'REST API', 'Sumsub'],
  },
  {
    id: 'limbo',
    kind: 'Project',
    title: 'Fraud Prevention System',
    eyebrow: 'Fraud Prevention',
    meta: 'Rule-based Risk Engine • 2023 — Present',
    description:
      'In-house fraud prevention platform used to validate transactions before payment processing through configurable merchant-specific risk rules.',
    bullets: [
      'Contributed to the migration of a legacy Kotlin fraud system to a modern FastAPI backend.',
      'Implemented rule-based transaction validation using IP analysis, geolocation, velocity checks, transaction patterns, and merchant-defined risk rules.',
      'Built backend workflows enabling operators to block risky emails, IP addresses, card identifiers, and suspicious transaction patterns.',
      'Optimised database queries and backend response paths to support low-latency fraud checks before payment execution.'
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'REST API', 'WebSocket', 'AWS S3', 'AWS SQS'],
  },
  {
    id: 'bank-transfer',
    kind: 'Project',
    title: 'Merchant Bank Transfer Infrastructure',
    eyebrow: 'Payments',
    meta: 'Bank Deposit / Withdrawal APIs • 2024 — Present',
    description:
      'Merchant-focused bank transfer infrastructure enabling deposit and withdrawal workflows through API-based payment operations and admin tooling.',
    bullets: [
      'Developed backend APIs returning merchant-provided bank account details for deposit and withdrawal workflows.',
      'Built payment operation flows allowing merchants to process bank transfer requests, fees, and transaction status updates.',
      'Supported merchant/admin panels for operational monitoring, transaction handling, and payment workflow management.',
      'Worked on a higher-traffic payment product with strong focus on reliability, response time, and database performance.'
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'REST API']
  },
  {
    id: 'vanet',
    kind: 'Project',
    title: 'Real-time Vehicle Monitoring Using VANET',
    eyebrow: 'MSc Research',
    meta: 'Middlesex University London & Tata Consultancy Services (TCS) • Apr 2023 — Sep 2023',
    description:
      'Research project conducted in collaboration with Tata Consultancy Services (TCS), focused on real-time vehicle diagnostics and predictive analysis using Vehicular Ad Hoc Networks and CAN data.',
    bullets: [
      'Collected real-time CAN Bus data from vehicles using VANET infrastructure and Cohda Wireless OBUs.',
      'Decoded and processed CAN/OBD-II vehicle telemetry data using Python for diagnostic and predictive analysis workflows.',
      'Applied ARX predictive models for engine coolant and catalyst temperature forecasting using real-time vehicle sensor data.',
      'Achieved MAE 1.48 and RMSE 3.35 during real-time diagnostic prediction experiments.'
    ],
    tech: [
      'Python',
      'Embedded C',
      'Socket Programming',
      'CAN Bus',
      'OBD-II',
      'Cohda Wireless OBU',
      'VANET',
      'ARX Model'
    ],
    link: 'https://vanet.mdx.ac.uk/'
  },
  {
    id: 'flowing',
    kind: 'Project',
    title: 'Dynamic Voucher/Crypto Purchasing',
    eyebrow: 'Crypto Payments',
    meta: 'Voucher / Crypto Purchase Infrastructure • 2023 — Present',
    description:
      'Internal payment processor platform supporting dynamic crypto and voucher purchase flows based on merchant and provider configurations.',
    bullets: [
      'Maintained and improved a Flask-based internal platform handling crypto and voucher purchase workflows.',
      'Supported provider selection, merchant-specific flows, transaction handling, and operational admin workflows.',
      'Improved backend performance through Redis caching, SQL optimisation, and maintenance of high-traffic payment processor flows.',
      'Worked with REST/WebSocket APIs, MySQL, Redis, Docker, Kubernetes, and AWS services in production environments.'
    ],
    tech: ['Python', 'Flask', 'MySQL', 'Redis', 'Docker', 'Kubernetes', 'AWS S3', 'AWS SQS', 'REST API', 'WebSocket'],
  }
]

export const stackGroups = [
  ['Programming Languages', 'code', ['Python', 'Java', 'C', 'C++', 'Embedded C']],
  ['Backend', 'settings_input_component', ['FastAPI', 'Flask', 'Django', 'Spring Boot', 'NestJS', 'REST API', 'WebSocket']],
  ['Cloud & DevOps', 'cloud', ['AWS', 'Docker', 'Kubernetes', 'ArgoCD', 'CI/CD', 'Cloudflare', 'Containerization']],
  ['AWS Services', 'cloud_queue', ['S3', 'SQS', 'KMS', 'CloudWatch', 'Cloud HSM']],
  ['Databases', 'database', ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'NoSQL', 'Relational DBs']],
  ['AI / Data', 'neurology', ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'OpenCV', 'TensorFlow', 'Scikit-learn', 'Machine Learning', 'Predictive Analytics']],
  ['Tools & OS', 'build', ['Git', 'Bitbucket', 'Jira', 'Agile/Scrum', 'CentOS', 'AlmaLinux', 'Red Hat', 'Windows', 'FreeBSD', 'Android', 'iOS']],
  ['Embedded / Research', 'memory', ['CAN Bus', 'OBD-II', 'Cohda Wireless OBU', 'V2V Communication']],
  ['Messaging / Realtime', 'sync_alt', ['Kafka', 'SQS']]
] as const

export const education = [
  { title: 'MSc Data Science', school: 'Middlesex University • London', dates: '2022 — 2023', body: 'Advanced specialization in data science, predictive analytics, and intelligent systems.', tags: ['Machine Learning', 'AI', 'Predictive Analytics', 'Data Science', 'Statistics'] },
  { title: 'BSc Computer Engineering', school: 'Middle East Technical University', dates: '2014 — 2021', body: 'Rigorous engineering foundation covering computing, systems, databases, and software design.', tags: ['Databases', 'Software Engineering', 'Algorithms', 'Computer Networks', 'Digital Logic'] }
]

export const milestones = [
  { title: 'APIException Success', text: 'Open-source FastAPI exception handling library and one of the most-starred exception handling repositories.', href: 'https://github.com/akutayural/APIException', icon: 'terminal' },
  { title: 'Python Weekly #710', text: 'APIException was featured in Python Weekly Issue #710.', href: 'https://www.pythonweekly.com/p/python-weekly-issue-710-august-14-2025-3200567a10d37d87', icon: 'newspaper' },
  { title: 'Top Python Libraries 2025', text: 'Selected by Tryolabs as one of the Top Python Libraries of 2025.', href: 'https://tryolabs.com/blog/top-python-libraries-2025', icon: 'star' },
  { title: '£1B+ Transaction Volume', text: 'Worked on systems supporting £1B+ transaction volume.', icon: 'monetization_on' },
  { title: 'Performance Optimisation', text: 'Improved backend response times and database load across production fintech systems.', icon: 'speed' },
  { title: 'Fraud Innovation', text: 'Built a real-time fraud detection system with a customizable rule engine.', icon: 'security' }
]
