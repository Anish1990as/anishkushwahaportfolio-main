export const SITE = {
  name: 'Anish Kushwaha',
  brand: 'Devzuno Technologies Pvt. Ltd.',
  shortBrand: 'Devzuno Technologies',
  url: 'https://anishkushwaha.in',
  companyUrl: 'https://devzuno.com',
  email: 'anishkushwaha890@gmail.com',
  phone: '+91 9219317352',
  phoneHref: '+919219317352',
  phoneSchema: '+91-9219317352',
  locality: 'Robertsganj, Sonbhadra',
  region: 'Uttar Pradesh',
  country: 'IN',
  countryName: 'India',
  locale: 'en_IN',
  image: 'https://anishkushwaha.in/anish-kushwaha.jpg',
  ogImage: 'https://anishkushwaha.in/og-image.jpg',
  lastMod: '2026-12-25',
  socials: {
    github: 'https://github.com/Anish1990as',
    linkedin: 'https://in.linkedin.com/in/anish-kushawaha',
    company: 'https://devzuno.com',
  },
  serviceAreas: [
    'Pan-India (All States)',
    'Delhi NCR',
    'Mumbai',
    'Bengaluru',
    'Hyderabad',
    'Pune',
    'Kolkata',
    'Lucknow',
    'Varanasi',
    'Uttar Pradesh',
    'Sonbhadra',
  ],
};

export const HOME_FAQS = [
  {
    id: 'faq-1',
    question: 'Do you provide website development across India?',
    answer:
      'Yes. Through Devzuno Technologies, I build custom business websites, e-commerce stores, and scalable web applications for startups, schools, and businesses across all states of India - including Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Lucknow, Varanasi, Sonbhadra, and remotely worldwide.',
  },
  {
    id: 'faq-2',
    question: 'Can you build Android and iOS mobile apps for businesses or schools?',
    answer:
      'Yes. I architect cross-platform Android and iOS mobile applications using React Native paired with secure Django, Django REST Framework, or Node.js backends and admin dashboards.',
  },
  {
    id: 'faq-3',
    question: 'Do you offer SEO services to rank on Google across India?',
    answer:
      'Yes. Services include technical SEO, on-page optimization, Schema.org structured data, Core Web Vitals speed improvements, pre-rendering, sitemap and Search Console setup, and both local and national SEO strategies across India.',
  },
  {
    id: 'faq-4',
    question: 'Do you handle digital marketing along with websites and apps?',
    answer:
      'Yes. Beyond development, Devzuno Technologies helps businesses across India grow online with digital marketing strategy, social media visibility, search positioning, and conversion-focused landing pages.',
  },
  {
    id: 'faq-5',
    question: 'How can I start a website, app, SEO, or School ERP project?',
    answer:
      'Use the contact form below, email anishkushwaha890@gmail.com, or call +91 9219317352 with your requirements. I typically respond within 24 hours with next steps.',
  },
];

export const SERVICES = [
  {
    slug: 'website-development',
    path: '/services/website-development/',
    num: '01',
    shortTitle: 'Website Development',
    title: 'Website Development Services',
    metaTitle: 'Website Development Services in India | Anish Kushwaha',
    metaDescription:
      'Custom React & Django website development across India. Fast, mobile-first business websites, e-commerce stores, and SaaS platforms built to convert.',
    eyebrow: 'Service · Web Engineering',
    headline: 'Fast, SEO-ready websites built to convert visitors into leads.',
    intro:
      'From high-converting business sites for growing Indian brands to custom full-stack React and Django platforms for startups nationwide, every site is engineered for speed, accessibility, and search visibility.',
    deliverables: [
      'Business & Corporate Websites',
      'Custom React & Django Web Apps',
      'E-commerce & Payment Integration',
      'Landing Pages Built for Leads',
      'Admin Dashboards & CMS Workflows',
      'Core Web Vitals & Technical SEO Setup',
    ],
    process: [
      {
        step: '01',
        title: 'Discovery & Structure',
        detail: 'Clarify business goals, target audience, page architecture, and search intent before writing code.',
      },
      {
        step: '02',
        title: 'Design & Responsive Build',
        detail: 'Craft clean, mobile-first UI using React with semantic HTML, accessible contrast, and fast assets.',
      },
      {
        step: '03',
        title: 'Backend, Forms & Integrations',
        detail: 'Connect Django REST APIs, databases, payment gateways, or lead forms securely.',
      },
      {
        step: '04',
        title: 'SEO Audit & Launch',
        detail: 'Configure metadata, Schema.org, sitemaps, SSL, cloud hosting, and Search Console verification.',
      },
    ],
    faqs: [
      {
        question: 'Do you build custom coded websites instead of slow templates?',
        answer:
          'Yes. Websites are custom-engineered with React, HTML/CSS, and Django or Node.js where backend logic is required - giving faster load times, cleaner SEO, and complete ownership.',
      },
      {
        question: 'Will my website be mobile-friendly and SEO-ready at launch?',
        answer:
          'Every project ships responsive across mobile, tablet, and desktop with semantic headings, meta tags, Open Graph cards, sitemap.xml, robots.txt, and structured data.',
      },
      {
        question: 'Can you redesign an existing slow or outdated website?',
        answer:
          'Yes. Existing sites can be redesigned for better UX, conversion clarity, mobile responsiveness, Core Web Vitals speed, and clean search indexing.',
      },
    ],
    tech: ['React.js', 'Python', 'Django', 'JavaScript', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS'],
    relatedProjects: ['school-thinker', 'restaurant-booking', 'lms-platform'],
    relatedBlogs: ['react-vite-spa-technical-seo-checklist', 'local-seo-guide-for-small-town-businesses'],
  },
  {
    slug: 'mobile-app-development',
    path: '/services/mobile-app-development/',
    num: '02',
    shortTitle: 'Mobile App Development',
    title: 'Mobile App Development Services',
    metaTitle: 'Mobile App Development in India (Android & iOS) | Anish Kushwaha',
    metaDescription:
      'Cross-platform React Native Android and iOS mobile app development across India. Scalable Django/Node APIs, admin dashboards, and store-ready builds.',
    eyebrow: 'Service · Mobile Engineering',
    headline: 'Cross-platform Android & iOS apps powered by reliable APIs.',
    intro:
      'Launch native-feeling Android and iOS apps from a single React Native codebase backed by secure Django REST Framework or Node.js APIs - ideal for schools, booking platforms, and growing businesses.',
    deliverables: [
      'Android & iOS Apps (React Native)',
      'School ERP & Parent/Student Apps',
      'Booking & E-commerce Mobile Flows',
      'Secure REST API & Auth Backends',
      'Role-Based Web Admin Dashboards',
      'Cloud Deployment & Play Store Prep',
    ],
    process: [
      {
        step: '01',
        title: 'Product Flows & Wireframes',
        detail: 'Map user roles (customers, staff, parents, admins), core screens, and offline/online edge cases.',
      },
      {
        step: '02',
        title: 'API & Database Architecture',
        detail: 'Design normalized PostgreSQL/MySQL schemas and fast Django REST Framework endpoints.',
      },
      {
        step: '03',
        title: 'React Native Development',
        detail: 'Build smooth, modular cross-platform screens with clean state management and responsive layouts.',
      },
      {
        step: '04',
        title: 'Testing & Release',
        detail: 'Validate performance, API security, and prepare production builds for rollout.',
      },
    ],
    faqs: [
      {
        question: 'Why choose React Native for business mobile apps?',
        answer:
          'React Native lets you ship both Android and iOS from one shared JavaScript/TypeScript codebase, reducing maintenance effort while delivering smooth native UI performance.',
      },
      {
        question: 'Do you also build the backend and admin panel for the app?',
        answer:
          'Yes. Every app can include a complete Python/Django or Node.js backend, relational database, authentication, payment integration, and a web-based admin dashboard.',
      },
      {
        question: 'Have you built mobile apps for education or ERP use cases?',
        answer:
          'Yes. School Thinker pairs its AI School ERP platform with React Native mobile workflows for streamlined operations across web and mobile.',
      },
    ],
    tech: ['React Native', 'React.js', 'Python', 'Django REST Framework', 'Node.js', 'PostgreSQL', 'Firebase', 'Docker'],
    relatedProjects: ['school-thinker', 'restaurant-booking'],
    relatedBlogs: ['react-native-vs-flutter-business-mobile-apps', 'ai-school-erp-architecture-django-react'],
  },
  {
    slug: 'seo-services',
    path: '/services/seo-services/',
    num: '03',
    shortTitle: 'SEO Services',
    title: 'Technical & Local SEO Services',
    metaTitle: 'SEO Services in India - Technical & Local SEO | Anish Kushwaha',
    metaDescription:
      'Technical SEO, on-page optimization, Schema.org structured data, Core Web Vitals, pre-rendering & local SEO services for businesses across India.',
    eyebrow: 'Service · Search Growth',
    headline: 'Technical & local SEO engineered for sustainable Google rankings.',
    intro:
      'Great websites deserve to be found. Combining developer-level technical SEO with clean local search strategy helps businesses rank for real customer queries - without spammy tricks or risky backlink schemes.',
    deliverables: [
      'Technical SEO Audits & Fixes',
      'Local SEO & Google Business Strategy',
      'Schema.org JSON-LD Structured Data',
      'On-Page Titles, Meta & Heading Hierarchy',
      'Core Web Vitals & Image Optimization',
      'Sitemap, Robots.txt & Search Console Setup',
    ],
    process: [
      {
        step: '01',
        title: 'Technical & Crawl Audit',
        detail: 'Check indexing blockers, broken metadata, duplicate URLs, render speed, and mobile usability.',
      },
      {
        step: '02',
        title: 'Keyword & Intent Mapping',
        detail: 'Align service pages and guides with genuine local and global queries buyers actually type.',
      },
      {
        step: '03',
        title: 'On-Page & Schema Implementation',
        detail: 'Write sharp meta tags, semantic HTML, internal links, FAQs, and rich JSON-LD structured data.',
      },
      {
        step: '04',
        title: 'Indexing & Iteration',
        detail: 'Submit sitemaps, verify Google Search Console, monitor queries, and improve pages climbing into top positions.',
      },
    ],
    faqs: [
      {
        question: 'How long does SEO take to show real results?',
        answer:
          'Brand and low-competition regional queries can begin appearing in weeks once indexed with strong technical SEO and a Google Business Profile. Competitive pan-India keywords typically require months of consistent content, service pages, and earned authority.',
      },
      {
        question: 'Do you optimize React and single-page websites for Google?',
        answer:
          'Yes. React/Vite sites benefit strongly from pre-rendered HTML per route, accurate canonical URLs, dynamic Open Graph metadata, and valid JSON-LD structured data.',
      },
      {
        question: 'Do you use white-hat SEO practices only?',
        answer:
          'Yes - no keyword stuffing, doorway city-spam pages, or bought spam backlinks. Focus stays on clean architecture, helpful content, local trust, and earned authority.',
      },
    ],
    tech: ['Technical SEO', 'Local SEO', 'Schema.org JSON-LD', 'Core Web Vitals', 'Google Search Console', 'Pre-rendering'],
    relatedProjects: ['school-thinker', 'lms-platform'],
    relatedBlogs: ['react-vite-spa-technical-seo-checklist', 'local-seo-guide-for-small-town-businesses'],
  },
  {
    slug: 'digital-marketing',
    path: '/services/digital-marketing/',
    num: '04',
    shortTitle: 'Digital Marketing',
    title: 'Digital Marketing & Growth Services',
    metaTitle: 'Digital Marketing Services in India | Devzuno Technologies',
    metaDescription:
      'Result-focused digital marketing, lead generation, social media visibility & conversion landing pages for startups and businesses across India.',
    eyebrow: 'Service · Digital Growth',
    headline: 'Turn online attention into real inquiries and measurable growth.',
    intro:
      'Devzuno Technologies combines engineering and marketing so your campaigns land on fast, persuasive pages backed by clean tracking, crisp positioning, and sustainable organic discovery.',
    deliverables: [
      'Digital Growth & Funnel Strategy',
      'High-Converting Landing Pages',
      'Social Media Presence & Content Plan',
      'Local & Search Visibility Campaigns',
      'Lead Capture & Inquiry Automation',
      'Analytics & Conversion Tracking',
    ],
    process: [
      {
        step: '01',
        title: 'Offer & Audience Audit',
        detail: 'Clarify what makes your business stand out and where your buyers search or spend time online.',
      },
      {
        step: '02',
        title: 'Landing Page & Messaging',
        detail: 'Build sharp, mobile-first pages with clear CTAs, proof, FAQs, and fast contact options.',
      },
      {
        step: '03',
        title: 'Channel Distribution',
        detail: 'Coordinate organic SEO, Google Business visibility, and targeted social campaigns consistently.',
      },
      {
        step: '04',
        title: 'Measure & Refine',
        detail: 'Track real inquiries and search performance to double down on channels that bring customers.',
      },
    ],
    faqs: [
      {
        question: 'Can you handle both website building and digital marketing together?',
        answer:
          'Yes. Having the same team build your website, SEO foundation, landing pages, and marketing funnel eliminates handoff gaps and speeds up execution.',
      },
      {
        question: 'Do you work with businesses across all of India?',
        answer:
          'Yes. We support schools, coaching institutes, startups, restaurants, clinics, and service businesses across Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Uttar Pradesh, and every state in India - plus remote global clients.',
      },
      {
        question: 'How do you measure marketing success?',
        answer:
          'Success is tracked through practical outcomes: search impressions, organic clicks, qualified inquiry form submissions, phone calls, and local visibility - not vanity metrics.',
      },
    ],
    tech: ['Lead Generation', 'Landing Pages', 'Social Media Strategy', 'Local Search', 'Google Search Console', 'Conversion UX'],
    relatedProjects: ['school-thinker', 'restaurant-booking'],
    relatedBlogs: ['local-seo-guide-for-small-town-businesses', 'automating-school-admissions-attendance-fees'],
  },
  {
    slug: 'ai-school-erp',
    path: '/services/ai-school-erp/',
    num: '05',
    shortTitle: 'AI School ERP',
    title: 'AI School ERP Software - School Thinker',
    metaTitle: 'AI School ERP Software in India (School Thinker) | Anish Kushwaha',
    metaDescription:
      'School Thinker by Devzuno Technologies - AI-powered School ERP automating admissions, attendance, fees, exams, transport & hostel operations on web and mobile.',
    eyebrow: 'Flagship Product · SaaS',
    headline: 'School Thinker: automate every school operation in one platform.',
    intro:
      'Built at Devzuno Technologies Pvt. Ltd., School Thinker brings admissions, attendance, fee management, examinations, transport, and hostel operations together into a modern web and mobile ERP built for growing schools.',
    deliverables: [
      'Digital Admissions & Student Records',
      'Attendance Tracking & Live Sync',
      'Fee Billing, Receipts & Dues Tracking',
      'Exam Scheduling & Result Management',
      'Transport & Hostel Operations',
      'Web Dashboard + React Native Mobile App',
    ],
    process: [
      {
        step: '01',
        title: 'Workflow Mapping',
        detail: 'Align ERP modules with your school’s existing classes, fee structures, staff roles, and academic calendar.',
      },
      {
        step: '02',
        title: 'Setup & Data Onboarding',
        detail: 'Configure clean student, faculty, fee, and route records securely inside PostgreSQL.',
      },
      {
        step: '03',
        title: 'Staff Training & Rollout',
        detail: 'Onboard admins, teachers, and operators with clear workflows designed to minimize manual errors.',
      },
      {
        step: '04',
        title: 'Ongoing Cloud Reliability',
        detail: 'Containerized Docker deployments backed by cloud infrastructure for dependable day-to-day operations.',
      },
    ],
    faqs: [
      {
        question: 'Which school departments does School Thinker cover?',
        answer:
          'School Thinker automates core school operations including admissions, attendance, fees, examinations, transport, and hostel management within one unified platform.',
      },
      {
        question: 'Does School Thinker work on both computers and mobile phones?',
        answer:
          'Yes. The platform is architected with React.js for web dashboards and React Native for mobile access, backed by Django and PostgreSQL.',
      },
      {
        question: 'Can schools in Sonbhadra, Uttar Pradesh, and across India adopt it?',
        answer:
          'Yes. Devzuno Technologies deploys School Thinker for institutions in Robertsganj, Sonbhadra, across Uttar Pradesh, and anywhere in India.',
      },
    ],
    tech: ['Python', 'Django', 'React.js', 'React Native', 'PostgreSQL', 'Docker', 'AWS'],
    relatedProjects: ['school-thinker', 'lms-platform'],
    relatedBlogs: ['ai-school-erp-architecture-django-react', 'automating-school-admissions-attendance-fees'],
  },
];

export const PROJECTS = [
  {
    slug: 'school-thinker',
    path: '/projects/school-thinker/',
    index: '01',
    featured: true,
    category: 'Flagship SaaS · AI School ERP',
    title: 'School Thinker',
    subtitle: 'AI-powered School ERP Platform',
    role: 'Founder & Lead Architect · Devzuno Technologies',
    period: 'Jan 2026 - Present',
    metaTitle: 'School Thinker AI School ERP Case Study | Anish Kushwaha',
    metaDescription:
      'Case study of School Thinker, an AI-powered School ERP built with Python, Django, React, React Native, PostgreSQL, Docker & AWS by Anish Kushwaha.',
    description:
      'Designed and built an AI-powered School ERP platform to automate admissions, attendance, fees, examinations, transport, and hostel operations across web and mobile.',
    summary:
      'Led end-to-end product development, modular system architecture, relational database schema design, REST APIs, and containerized cloud deployment for Devzuno Technologies.',
    challenge:
      'Schools frequently juggle disconnected registers, spreadsheets, and separate apps for admissions, attendance, fee collection, exams, transport, and hostel operations - creating duplicate entry and poor visibility for administrators.',
    solution:
      'Architected a unified, modular School ERP where every operational workflow shares a clean PostgreSQL data model, secure Django REST APIs, a fast React web dashboard, and React Native mobile apps deployed inside Docker containers.',
    highlights: [
      'Automated workflows for admissions, attendance, fee management, and exams',
      'Transport and hostel management modules built inside a unified platform',
      'Cross-platform web and mobile experience powered by React and React Native',
      'Dockerized Django backend with PostgreSQL and AWS cloud infrastructure',
    ],
    architecture: [
      'Modular Django backend separating admissions, attendance, billing, exams, and transport domains',
      'Relational PostgreSQL schema designed for clean audit trails and concurrent operations',
      'REST API layer shared across React web dashboards and React Native mobile clients',
      'Dockerized services with Nginx/cloud hosting for predictable, repeatable deployments',
    ],
    tech: ['Python', 'Django', 'React.js', 'React Native', 'PostgreSQL', 'Docker', 'AWS'],
    relatedServices: ['ai-school-erp', 'website-development', 'mobile-app-development'],
    relatedBlogs: ['ai-school-erp-architecture-django-react', 'automating-school-admissions-attendance-fees'],
  },
  {
    slug: 'restaurant-booking',
    path: '/projects/restaurant-booking/',
    index: '02',
    featured: false,
    category: 'Full-Stack Web Platform',
    title: 'Restaurant Booking System',
    subtitle: 'Reservations, Payments & Admin Panel',
    role: 'Python Developer Intern',
    period: 'Aug 2025 - Nov 2025',
    metaTitle: 'Restaurant Booking System Case Study | Anish Kushwaha',
    metaDescription:
      'Full-stack Restaurant Booking System with table reservations, payment gateway integration, Django REST APIs, React UI, and admin panel.',
    description:
      'Engineered a full-featured booking platform with user registration, secure table reservations, active payment gateway integration, and a comprehensive admin management panel.',
    summary:
      'Built during a remote Python Developer internship to streamline table reservations with RESTful Django APIs, React client workflows, and reliable payment confirmation.',
    challenge:
      'Manual phone-based table bookings cause double reservations, missed confirmations, and lack of payment security during peak dining hours.',
    solution:
      'Built an end-to-end reservation workflow connecting a responsive React frontend with Django/Flask REST APIs, SQL persistence, payment gateway verification, and an admin management dashboard.',
    highlights: [
      'User registration, authentication, and real-time table reservation flow',
      'Secure payment gateway integration with booking confirmation',
      'Admin dashboard for managing reservations, availability, and operations',
      'RESTful backend APIs with SQL database design and unit testing',
    ],
    architecture: [
      'React frontend handling account registration, time-slot selection, and booking status',
      'RESTful Python backend validating table availability before confirming reservations',
      'Server-side payment verification protecting booking integrity',
      'Dedicated admin dashboard backed by structured SQL models and unit tests',
    ],
    tech: ['Python', 'React.js', 'Django/Flask', 'REST APIs', 'SQL', 'Unit Testing'],
    relatedServices: ['website-development', 'digital-marketing'],
    relatedBlogs: ['react-vite-spa-technical-seo-checklist'],
  },
  {
    slug: 'lms-platform',
    path: '/projects/lms-platform/',
    index: '03',
    featured: false,
    category: 'EdTech Web Application',
    title: 'Learning Management System (LMS)',
    subtitle: 'Courses, Quizzes & Progress Tracking',
    role: 'Summer Trainee · Techpile Technology',
    period: 'Jul 2024 - Aug 2025',
    metaTitle: 'Learning Management System (LMS) Case Study | Anish Kushwaha',
    metaDescription:
      'Django-based Learning Management System featuring course catalogs, custom quizzes, video lectures, and student progress tracking.',
    description:
      'Collaborated on developing a robust Learning Management System for student course management, featuring custom quizzes, video lectures, and student progress tracking.',
    summary:
      'Designed and shipped collaboratively using Django and modern web fundamentals to give students a structured learning flow with interactive assessments.',
    challenge:
      'Learners needed one organized place to watch lectures, attempt assessments, and track course progress without scattering material across chats and drives.',
    solution:
      'Collaborated in a team to build a Django LMS combining structured course management, video lecture delivery, custom quiz evaluation, and progress tracking inside a responsive interface.',
    highlights: [
      'Structured course catalog and video lecture delivery experience',
      'Custom quiz workflows for evaluating student understanding',
      'Progress tracking dashboard helping students follow course completion',
      'Responsive frontend built with HTML5, CSS3, JavaScript, and Bootstrap',
    ],
    architecture: [
      'Django MTV structure managing courses, modules, lectures, quizzes, and learners',
      'Interactive quiz submission logic tied to student progress tracking',
      'Responsive Bootstrap, HTML5, CSS3, and JavaScript templates',
      'Collaborative Git workflow across team contributors',
    ],
    tech: ['Django', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Git'],
    relatedServices: ['website-development', 'ai-school-erp'],
    relatedBlogs: ['automating-school-admissions-attendance-fees', 'ai-school-erp-architecture-django-react'],
  },
];

export const BLOG_POSTS = [
  {
    slug: 'ai-school-erp-architecture-django-react',
    path: '/blog/ai-school-erp-architecture-django-react/',
    title: 'How to Architect a Modular AI School ERP with Django, React & Docker',
    metaTitle: 'How to Architect an AI School ERP (Django & React) | Anish Kushwaha',
    metaDescription:
      'Practical engineering blueprint for building a scalable School ERP covering admissions, attendance, fees, exams, transport, and mobile apps using Django and React.',
    category: 'Architecture',
    datePublished: '2026-12-20',
    readTime: '6 min read',
    excerpt:
      'A real-world look at structuring a multi-module School ERP backend, relational PostgreSQL schemas, shared REST APIs for web and React Native, and repeatable Docker deployments.',
    sections: [
      {
        id: 'why-modular',
        heading: '1. Keep domains modular from day one',
        paragraphs: [
          'A School ERP quickly becomes difficult to maintain if admissions, attendance, fee billing, examinations, transport, and hostel logic all live inside a single tangled app. Splitting each domain into focused Django apps gives clear ownership and makes future changes much safer.',
          'Core entities like Students, Guardians, Staff, Academic Years, and Classes should remain clean shared references so every module speaks the same language without duplicating records.',
        ],
        bullets: [
          'core - academic years, classes, sections, roles, and permissions',
          'admissions - inquiries, applications, document checks, and enrollment conversion',
          'attendance - daily student/staff attendance and sync-ready logs',
          'finance - fee structures, invoices, receipts, dues, and concessions',
          'academics - timetables, exams, grading rules, and report cards',
          'operations - transport routes, vehicles, and hostel allocation',
        ],
      },
      {
        id: 'database-integrity',
        heading: '2. Design PostgreSQL schemas for auditability',
        paragraphs: [
          'Schools care deeply about historical accuracy: last year’s fee structure, past exam marks, and receipt logs must never silently break when a new academic session starts. Scope transactional tables to an academic session ID and prefer immutable ledger records for fee payments.',
          'Add proper composite indexes on frequently filtered columns such as (school_id, academic_year, class_id, date) so dashboards stay fast even as records grow across years.',
        ],
      },
      {
        id: 'shared-api',
        heading: '3. One REST API powering web and mobile',
        paragraphs: [
          'Using Django REST Framework as a clean API layer allows both the React.js admin dashboard and React Native mobile apps to share consistent authentication, validation, and role-based access control.',
          'Always enforce authorization on the backend rather than trusting UI visibility alone - for example, ensuring a teacher only updates assigned classes and a parent only sees linked student records.',
        ],
      },
      {
        id: 'deployment',
        heading: '4. Ship reliably with Docker and managed cloud',
        paragraphs: [
          'Containerizing the API, reverse proxy, and background workers with Docker Compose keeps development, staging, and production behavior predictable. Automated database backups and environment-based secrets should be treated as mandatory before onboarding real schools.',
        ],
      },
    ],
    relatedServices: ['ai-school-erp', 'mobile-app-development', 'website-development'],
    relatedProjects: ['school-thinker'],
  },
  {
    slug: 'react-vite-spa-technical-seo-checklist',
    path: '/blog/react-vite-spa-technical-seo-checklist/',
    title: 'React + Vite Technical SEO Checklist for Real Google Rankings',
    metaTitle: 'React & Vite Technical SEO Checklist (2026) | Anish Kushwaha',
    metaDescription:
      'Fix empty root HTML, missing canonical tags, broken robots.txt, and slow LCP images on React + Vite sites using pre-rendering, JSON-LD, and sitemaps.',
    category: 'Technical SEO',
    datePublished: '2026-12-22',
    readTime: '7 min read',
    excerpt:
      'Why default React + Vite builds struggle to rank, and the exact checklist - per-route pre-rendered HTML, unique meta tags, Schema.org JSON-LD, Core Web Vitals, and clean sitemaps - that fixes it.',
    sections: [
      {
        id: 'empty-root',
        heading: '1. Never leave every crawler staring at an empty div',
        paragraphs: [
          'A standard Vite React build outputs one index.html containing only an empty root div. While Googlebot can execute JavaScript, social preview bots, several AI crawlers, and slower crawl budgets prefer complete HTML immediately in the response.',
          'Pre-rendering each route at build time into its own folder/index.html gives instant first-byte content, accurate per-page meta tags, and zero 404 issues on static hosting.',
        ],
      },
      {
        id: 'metadata-schema',
        heading: '2. Unique head tags and honest JSON-LD schema',
        paragraphs: [
          'Every indexable route deserves a crisp title (~50-60 chars), a compelling meta description (~150-160 chars), a canonical URL, Open Graph/Twitter cards with a 1200×630 image, and valid Schema.org JSON-LD matching visible content.',
        ],
        bullets: [
          'Remove obsolete meta keywords tags that Google ignores',
          'Add BreadcrumbList schema on every inner service, project, and blog page',
          'Keep FAQPage schema text identical to the visible accordion on the page',
          'Ensure only one H1 exists per page and headings never skip randomly',
        ],
      },
      {
        id: 'core-web-vitals',
        heading: '3. Fix image sizes and render-blocking fonts',
        paragraphs: [
          'Replacing oversized 300+ KB portraits with properly cropped Retina-sized assets, adding explicit width/height attributes to stop layout shift (CLS), preloading the hero LCP image, and loading Google Fonts via link + preconnect instead of CSS @import yields immediate speed gains.',
        ],
      },
      {
        id: 'crawl-files',
        heading: '4. Audit robots.txt, sitemap.xml, and RSS',
        paragraphs: [
          'Make sure robots.txt includes a valid User-agent: * Allow: / group with no orphan Crawl-delay rules, and keep sitemap.xml free of #hash fragment URLs. An RSS feed (/feed.xml) and /llms.txt further improve discovery across aggregators and AI search tools.',
        ],
      },
    ],
    relatedServices: ['seo-services', 'website-development'],
    relatedProjects: ['school-thinker'],
  },
  {
    slug: 'local-seo-guide-for-small-town-businesses',
    path: '/blog/local-seo-guide-for-small-town-businesses/',
    title: 'How Businesses in Sonbhadra & Small Cities Can Rank Higher on Google',
    metaTitle: 'Local SEO Guide for Small Cities & Sonbhadra | Anish Kushwaha',
    metaDescription:
      'Step-by-step local SEO playbook for businesses in Robertsganj, Sonbhadra, and Tier-2/3 Indian cities covering Google Business Profile, reviews, service pages, and citations.',
    category: 'Local SEO',
    datePublished: '2026-12-23',
    readTime: '5 min read',
    excerpt:
      'Practical local ranking steps - without spammy doorway pages - for schools, clinics, restaurants, and service businesses competing in Robertsganj, Sonbhadra, and nearby UP cities.',
    sections: [
      {
        id: 'gbp-first',
        heading: '1. Start with a complete Google Business Profile',
        paragraphs: [
          'When local customers search for a website developer, clinic, school, or restaurant nearby, the Google Maps local pack often captures the majority of clicks. Verify your business profile, choose accurate categories, add real photos, and keep phone, hours, and website links completely accurate.',
        ],
      },
      {
        id: 'service-pages',
        heading: '2. Build focused pages for each real service',
        paragraphs: [
          'Instead of cramming every keyword onto a single homepage, publish one clear page per core service explaining what you deliver, who it helps, how the process works, and common questions buyers ask.',
          'Avoid generating dozens of duplicate pages that only swap city names - Google treats those as doorway spam. Mention real service areas naturally and back them up with genuine client proof.',
        ],
      },
      {
        id: 'reviews-nap',
        heading: '3. Earn authentic reviews and keep NAP consistent',
        paragraphs: [
          'Consistent Name, Address, and Phone (NAP) across your website, LinkedIn, Justdial, Sulekha, IndiaMART, and social profiles builds strong local trust signals. After completing work, politely ask satisfied customers for honest Google reviews describing the actual service they used.',
        ],
      },
      {
        id: 'track-gsc',
        heading: '4. Measure queries in Google Search Console',
        paragraphs: [
          'Submit your sitemap in Search Console and review impressions every two weeks. Pages already showing up around positions 8-20 are your fastest wins - expanding their clarity, internal links, and FAQs can lift them into top click positions.',
        ],
      },
    ],
    relatedServices: ['seo-services', 'digital-marketing', 'website-development'],
    relatedProjects: ['restaurant-booking', 'school-thinker'],
  },
  {
    slug: 'automating-school-admissions-attendance-fees',
    path: '/blog/automating-school-admissions-attendance-fees/',
    title: 'A Practical Guide to Automating School Admissions, Attendance & Fee Billing',
    metaTitle: 'Automating School Admissions, Attendance & Fees | Anish Kushwaha',
    metaDescription:
      'How schools eliminate spreadsheet errors by digitizing admissions, live attendance, fee receipts, exams, and transport in one connected ERP workflow.',
    category: 'School ERP',
    datePublished: '2026-12-24',
    readTime: '5 min read',
    excerpt:
      'Moving off paper registers doesn’t have to overwhelm staff. Here is the clean phased rollout order schools can use to digitize admissions, attendance, fees, exams, and transport.',
    sections: [
      {
        id: 'phased-rollout',
        heading: '1. Digitize in phases instead of all at once',
        paragraphs: [
          'Many school software rollouts stall because teams try to switch every department overnight. Starting with clean student records, admissions, and fee billing delivers immediate clarity before expanding into exams, transport, and hostel operations.',
        ],
      },
      {
        id: 'fee-reconciliation',
        heading: '2. Automate fee receipts and dues visibility',
        paragraphs: [
          'Connecting student profiles directly to session fee rules eliminates manual arithmetic mistakes. Administrators immediately see pending dues by class, payment mode breakdowns, and downloadable receipts for parents.',
        ],
      },
      {
        id: 'attendance-mobile',
        heading: '3. Make daily attendance effortless for teachers',
        paragraphs: [
          'Teachers adopt tools that save time during the first five minutes of class. Fast mobile-first attendance screens inside React Native let staff mark classes quickly with instant synchronization to the principal’s dashboard.',
        ],
      },
    ],
    relatedServices: ['ai-school-erp', 'mobile-app-development'],
    relatedProjects: ['school-thinker', 'lms-platform'],
  },
  {
    slug: 'react-native-vs-flutter-business-mobile-apps',
    path: '/blog/react-native-vs-flutter-business-mobile-apps/',
    title: 'React Native vs Flutter for Business & School Mobile Apps',
    metaTitle: 'React Native vs Flutter for Business Apps | Anish Kushwaha',
    metaDescription:
      'An honest engineering comparison between React Native and Flutter for founders deciding how to build Android and iOS apps alongside a web dashboard.',
    category: 'Mobile Engineering',
    datePublished: '2026-12-25',
    readTime: '5 min read',
    excerpt:
      'Both frameworks ship great Android and iOS apps - the smarter choice comes down to your web stack, team familiarity, ecosystem needs, and long-term maintenance cost.',
    sections: [
      {
        id: 'shared-skills',
        heading: '1. Team velocity and web code synergy',
        paragraphs: [
          'If your web dashboard already runs on React, TypeScript, and Node or Django REST APIs, React Native lets engineers share mental models, validation helpers, API clients, and business logic seamlessly across web and mobile.',
        ],
      },
      {
        id: 'ui-performance',
        heading: '2. UI feel and performance trade-offs',
        paragraphs: [
          'Flutter renders its own UI canvas with pixel-level consistency across devices, while React Native renders real native platform components. For data-driven business, booking, and School ERP apps, both perform smoothly when lists, images, and network calls are properly optimized.',
        ],
      },
      {
        id: 'decision-guide',
        heading: '3. Simple decision framework',
        paragraphs: [
          'Choose React Native when you already invest in JavaScript/TypeScript and React on the web, want faster hiring across web+mobile, and value direct native component look and feel. Choose Flutter when you have a dedicated Dart team or heavily custom graphic-driven UI across every platform.',
        ],
      },
    ],
    relatedServices: ['mobile-app-development', 'website-development'],
    relatedProjects: ['school-thinker', 'restaurant-booking'],
  },
];

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);
export const getProjectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);
export const getBlogBySlug = (slug) => BLOG_POSTS.find((b) => b.slug === slug);
