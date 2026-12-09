export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  period: string;
  status: 'Completed' | 'In Progress';
  client: string;
  role: string;
  category: string;
  summary: string;
  description: string;
  approachTitle: string;
  approachBody: string;
  stack: string[];
  highlights: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceRole {
  title: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface ExperienceSlide {
  src: string;
  alt: string;
  caption: string;
  positionClass?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  category: string;
  orgLink?: string;
  orgLinkLabel?: string;
  images: ExperienceSlide[];
  roles: ExperienceRole[];
}

export interface EducationItem {
  institution: string;
  credential: string;
  period: string;
  location: string;
  description: string;
  highlight?: string;
  logo?: string;
  current?: boolean;
}

export interface AwardItem {
  title: string;
  issuer: string;
  period: string;
}

export interface SkillItem {
  name: string;
  category: 'Project Management' | 'Business Analysis' | 'Technical' | 'Tools';
  description: string;
}

export const profile = {
  name: 'Kanchana Piyasekara',
  shortName: 'Kanchana P.',
  headline: 'Project Management & Business Analysis · Computing & IS Undergraduate',
  eyebrow: 'BSc. (Hons) Computing & Information Systems · SUSL',
  heroTitleStart: 'Driving structured delivery across',
  heroTitleItalic: 'technology & teams.',
  heroIntro:
    'Results-driven Computing & Information Systems undergraduate combining technical fluency with executive leadership across IEEE SUSL, Rotaract, and national volunteer organizations. Seeking a Project Management or Business Analysis internship.',
  aboutLead:
    'I bridge technical architecture and business clarity—guiding cross-functional teams, managing project lifecycles, and turning complex requirements into structured, accountable deliverables.',
  aboutBody:
    'From chairing the IEEE Student Branch at Sabaragamuwa University of Sri Lanka and directing membership strategy at Rotaract SUSL, to shipping full-stack applications and authoring complete Product Requirements Documents, I bring Agile discipline, stakeholder alignment, and hands-on engineering fluency to fast-moving initiatives.',
  email: 'kanchanaz2002@gmail.com',
  phone: '+94 77 652 8717',
  location: 'Colombo, Sri Lanka · Sabaragamuwa University of Sri Lanka',
  shortLocation: 'Colombo, Sri Lanka',
  availability:
    'Seeking a Project Management or Business Analysis internship — open to structured delivery roles, product collaborations, and technology leadership opportunities.',
  cvPath: '/CV.pdf',
  cvDownloadName: 'Kanchana_Piyasekara_CV.pdf',
  websiteUrl: 'https://kanchana-piyasekara.vercel.app',
  githubUrl: 'https://github.com/mrkhp2002',
  githubHandle: 'mrkhp2002',
  linkedinUrl: 'https://www.linkedin.com/in/kanchana15',
  linkedinHandle: 'kanchana15',
  languages: [
    { name: 'Sinhala', proficiency: 'Native' },
    { name: 'English', proficiency: 'Fluent' },
  ],
  profilePhoto: '/images/profile-photo.jpg',
  aboutPhoto: '/images/about-photo.jpg',
  communityPhoto: '/images/about-bg.jpg',
  socials: [
    {
      label: 'LinkedIn',
      handle: 'in/kanchana15',
      href: 'https://www.linkedin.com/in/kanchana15',
      kind: 'linkedin' as const,
    },
    {
      label: 'GitHub',
      handle: '@mrkhp2002',
      href: 'https://github.com/mrkhp2002',
      kind: 'github' as const,
    },
    {
      label: 'Instagram',
      handle: '@ar._khp',
      href: 'https://www.instagram.com/ar._khp?cnvx=cms3eDV5Y3B1cHRy',
      kind: 'instagram' as const,
    },
    {
      label: 'Facebook',
      handle: 'mr.khp.fb',
      href: 'https://www.facebook.com/mr.khp.fb?mibextid=ZbWKwL',
      kind: 'facebook' as const,
    },
    {
      label: 'YouTube',
      handle: '@kanchanapiyasekara',
      href: 'https://youtube.com/@kanchanapiyasekara',
      kind: 'youtube' as const,
    },
  ],
};

export const impactMetrics = [
  { value: '20+', label: 'Events & Programs Coordinated' },
  { value: '04', label: 'Flagship Software & Analytics Projects' },
  { value: '03', label: 'Executive & National Leadership Roles' },
  { value: '03', label: 'Awards, Hackathons & Designathons' },
];

export const projects: ProjectItem[] = [
  {
    id: 'internship-application-tracker',
    index: '01',
    title: 'Internship Application Tracker',
    period: 'Dec 2026',
    status: 'Completed',
    client: 'Open-Source Product · GitHub',
    role: 'Creator & Full-Stack Engineer',
    category: 'Pipeline Automation & AI ATS',
    summary:
      'Operationalizes candidate pipeline tracking into an automated relational system—replacing loose spreadsheets with deterministic structures, Kanban workflows, and AI-driven ATS optimization.',
    description:
      'Designed and built an end-to-end application management platform powered by React 19, TypeScript, Express, and Firebase. Integrates Gemini AI and server-side PDF parsing to evaluate resume-to-role ATS fit while tracking application lifecycles, deadlines, and conversion analytics.',
    approachTitle: 'System & Product Architecture',
    approachBody:
      'Replaces error-prone spreadsheets with strict Zod-validated schemas, drag-and-drop Kanban pipelines (@dnd-kit), TanStack relational tables, Firebase security rules, and visual pipeline analytics (Recharts).',
    stack: [
      'React 19',
      'TypeScript',
      'Express',
      'Firebase',
      'Gemini AI',
      'Tailwind CSS',
      'Recharts',
    ],
    highlights: [
      'Automated candidate pipeline with drag-and-drop Kanban stages and sortable relational tables',
      'AI-driven ATS optimization with PDF resume ingestion (unpdf) and Google GenAI feedback',
      'Deterministic Zod schema validation, Firebase security specification, and Vercel deployment',
    ],
    image: '/images/work-ieee-bg.jpg',
    githubUrl: 'https://github.com/mrkhp2002/Internship-Application-Tracker',
    liveUrl: 'https://internship-application-tracker-steel.vercel.app',
  },
  {
    id: 'volleyreel',
    index: '02',
    title: 'VolleyReel — AI Volleyball Analytics',
    period: 'Feb 2026 – Aug 2026',
    status: 'Completed',
    client: '15-Week Academic Capstone (Group Project)',
    role: 'Frontend Lead & Core Setup Architect',
    category: 'AI Sports Analytics & Web Platform',
    summary:
      'AI-assisted volleyball highlight and analytics platform combining audio-signal event detection (whistles & energy peaks) with human-in-the-loop review and tournament dashboards.',
    description:
      'Led complete React frontend engineering and core project setup for a 4-member Scrum capstone team. Established the repository structure, Git branching strategy, FastAPI backend scaffolding, PostgreSQL schema configuration, and Tournament Analytics & Reporting module.',
    approachTitle: 'Delivery & Agile Execution',
    approachBody:
      'Delivered across 2-week Scrum sprints with parallel module branches (`dev_match_upload`, `dev_team_management`, `dev_highlight_analytics`, `dev_tournament_reporting`) integrated via pull-request reviews into a unified SPA + FastAPI architecture.',
    stack: [
      'React.js',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'FFmpeg',
      'OpenCV',
      'Librosa',
    ],
    highlights: [
      'Led complete React.js frontend implementation and Tournament Analytics & Reporting module',
      'Integrated client workflows with FastAPI backend, audio/video AI pipeline, and PostgreSQL',
      'Authored team Git workflow, sprint cadence, and initial repository/API architecture',
    ],
    image: '/images/work-sb-bg.jpg',
    githubUrl: 'https://github.com/mrkhp2002/volleyreel',
    liveUrl: 'https://vollyreels.vercel.app',
  },
  {
    id: 'social-media-hub',
    index: '03',
    title: 'Social Media Post Share Hub',
    period: 'Oct 2026 – Ongoing',
    status: 'In Progress',
    client: 'Independent Portfolio Project · Cloud Deployment',
    role: 'Technical Project Manager',
    category: 'Content Operations & SaaS Architecture',
    summary:
      'Automated multi-platform content operations platform streamlining collaboration between designers, writers, and PR coordinators with role-based publishing workflows.',
    description:
      'Defined product strategy and authored the complete Product Requirements Document (PRD), establishing relational database schemas and role-based approval pipelines. Managed end-to-end technical execution and cloud provisioning using an AI-orchestrated engineering workflow.',
    approachTitle: 'Technical Product Management',
    approachBody:
      'Translated content-team bottlenecks into clear functional specifications, RBAC state machines, and a scalable monorepo architecture using Next.js, NestJS, PostgreSQL, and Redis queues for scheduled cross-platform publishing.',
    stack: [
      'Next.js',
      'NestJS',
      'PostgreSQL',
      'Redis',
      'Product Strategy (PRD)',
      'Cloud Ops',
    ],
    highlights: [
      'Authored full Product Requirements Document (PRD), database schemas, and RBAC workflows',
      'Orchestrated AI-assisted development (Antigravity) across a full-stack monorepo',
      'Provisioned cloud infrastructure for automated multi-platform publishing pipelines',
    ],
    image: '/images/work-khp-bg.jpg',
    githubUrl: 'https://github.com/mrkhp2002/social-media-hub',
  },
  {
    id: 'itsm-performance-dashboard',
    index: '04',
    title: 'IT Service Ticket Management & KPI Dashboard',
    period: 'Jul 2026 – Sep 2026',
    status: 'Completed',
    client: 'IEEE Elevate · PM & Business Analytics',
    role: 'Project Manager & Business Analyst',
    category: 'ITSM & Business Analytics',
    summary:
      'Structured IT service management framework and analytics dashboard built to illuminate ticket volume, SLA compliance, resolution velocity, recurring incidents, and technician workload.',
    description:
      'Conceptualized and structured a data-driven ITSM solution under IEEE Elevate to diagnose operational bottlenecks across IT support teams. Produced formal project governance artifacts alongside standardized reporting templates for management visibility.',
    approachTitle: 'Business Analysis & Governance Artifacts',
    approachBody:
      'Combined current-state process mapping with stakeholder analysis to define actionable SLAs, clear escalation accountability, and standardized ticket logging for repeatable performance analysis.',
    stack: [
      'Project Charter',
      'Stakeholder Register',
      'Process Mapping',
      'KPI Framework',
      'Microsoft Excel',
      'ITSM',
    ],
    highlights: [
      'Developed full Project Charter, Stakeholder Register, and current-state process map',
      'Established SLA compliance KPI framework and technician workload visibility metrics',
      'Built standardized ticket tracking template powering recurring issue analysis',
    ],
    image: '/images/about-bg.jpg',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'ieee-susl',
    organization: 'IEEE Student Branch — Sabaragamuwa University of Sri Lanka',
    category: 'Executive Governance & Technology Leadership',
    orgLink: 'https://www.linkedin.com/company/89689555/',
    orgLinkLabel: 'View on LinkedIn',
    images: [
      {
        src: '/images/leadership/ee1.jpg',
        alt: 'Kanchana Piyasekara addressing the IEEE Student Branch SUSL Annual General Meeting 2026',
        caption: 'AGM 2026 · Keynote Address',
        positionClass: 'object-[center_32%]',
      },
      {
        src: '/images/leadership/ee2.jpg',
        alt: 'Kanchana Piyasekara receiving Certificate of Appreciation at IEEE SUSL AGM 2026',
        caption: 'AGM 2026 · Certificate of Appreciation',
        positionClass: 'object-[center_22%]',
      },
      {
        src: '/images/leadership/ee3.jpg',
        alt: 'IEEE Student Branch of Sabaragamuwa University of Sri Lanka AGM 2026 group photo',
        caption: 'AGM 2026 · Executive Committee & Members',
        positionClass: 'object-[center_64%]',
      },
    ],
    roles: [
      {
        title: 'Chairperson',
        period: 'Nov 2025 — Present',
        description:
          'Lead the executive committee and cross-functional student teams, setting strategic priorities, overseeing branch governance, and guiding annual operations.',
        highlights: [
          'Delegate responsibilities across organizing committees, establish accountability milestones, and mentor junior officers to ensure consistent execution.',
          'Serve as primary liaison with university administration, IEEE Sri Lanka Section leadership, and external industry partners to align initiatives with stakeholder expectations.',
        ],
      },
    ],
  },
  {
    id: 'rotaract-susl',
    organization: 'Rotaract Club of Sabaragamuwa University of Sri Lanka',
    category: 'Executive Committee & Membership Strategy',
    orgLink: 'https://www.linkedin.com/company/rotaract-club-of-sabaragamuwa-university-of-sri-lanka/posts/',
    orgLinkLabel: 'View on LinkedIn',
    images: [
      {
        src: '/images/leadership/rtc1.jpg',
        alt: 'Kanchana Piyasekara receiving board appointment at Rotaract SUSL INCEPTION 26',
        caption: 'INCEPTION ’26 · Board Appointment',
        positionClass: 'object-[center_22%]',
      },
      {
        src: '/images/leadership/rtc2.jpg',
        alt: 'Kanchana Piyasekara seated with Rotaract SUSL officers during INCEPTION 26',
        caption: 'INCEPTION ’26 · Executive Committee',
        positionClass: 'object-[center_20%]',
      },
      {
        src: '/images/leadership/rtc3.jpg',
        alt: 'Formal portrait of Kanchana Piyasekara at Rotaract Club of SUSL INCEPTION 26',
        caption: 'INCEPTION ’26 · Director of Membership',
        positionClass: 'object-[center_18%]',
      },
    ],
    roles: [
      {
        title: 'Director of Membership Development',
        period: 'Jul 2026 — Present',
        description:
          'Serve on the Executive Committee and Board of Directors, shaping club-wide recruitment, onboarding, and member retention strategies.',
        highlights: [
          'Direct and support a network of batch representatives to drive cross-faculty engagement, strengthen internal communication, and sustain active volunteer participation.',
          'Standardized membership tracking and reporting processes to give club leadership clear visibility into growth and engagement trends.',
        ],
      },
    ],
  },
  {
    id: 'sasnaka-sansada',
    organization: 'Sasnaka Sansada Foundation',
    category: 'National Volunteer Operations',
    orgLink: 'https://www.linkedin.com/company/66216564/?skipRedirect=true',
    orgLinkLabel: 'View on LinkedIn',
    images: [
      {
        src: '/images/leadership/ss1.jpg',
        alt: 'Sasnaka Sansada Foundation Annual General Meeting 2024/25 at New Arts Theatre, University of Colombo',
        caption: 'AGM 2024/25 · University of Colombo',
        positionClass: 'object-[center_66%]',
      },
      {
        src: '/images/leadership/ss2.jpg',
        alt: 'Main stage presentation at Sasnaka Sansada Foundation Annual General Meeting 2024/25',
        caption: 'AGM 2024/25 · Main Stage Coverage',
        positionClass: 'object-center',
      },
      {
        src: '/images/leadership/ss3.jpg',
        alt: 'Sasnaka Sansada Foundation leadership and media team at Annual General Meeting 2025/26',
        caption: 'AGM 2025/26 · Team & Division Leads',
        positionClass: 'object-[center_58%]',
      },
    ],
    roles: [
      {
        title: 'Co-Head, Photography Division',
        period: 'Apr 2025 — Present',
        description:
          'Co-lead a volunteer media and photography division, overseeing team scheduling, workload allocation, and quality standards across national-level volunteer operations.',
        highlights: [
          'Mentor volunteer team members and collaborate with division and project leads to align media deliverables with organizational goals.',
          'Resolve on-ground logistical challenges across multi-location national volunteer programs.',
        ],
      },
    ],
  },
];

export const skillsList: SkillItem[] = [
  // Project Management
  {
    name: 'Project Planning & Scheduling',
    category: 'Project Management',
    description: 'Structuring roadmaps, milestones, timelines, and delivery dependencies.',
  },
  {
    name: 'Agile & Scrum Delivery',
    category: 'Project Management',
    description: 'Running 2-week sprints, backlog prioritization, and iterative releases.',
  },
  {
    name: 'Task Delegation & Coordination',
    category: 'Project Management',
    description: 'Aligning cross-functional committees and engineering squads with clear ownership.',
  },
  {
    name: 'Budget Management',
    category: 'Project Management',
    description: 'Resource allocation, cost tracking, and operational accountability.',
  },
  // Business Analysis
  {
    name: 'Requirements Gathering & PRDs',
    category: 'Business Analysis',
    description: 'Translating stakeholder goals into complete Product Requirements Documents.',
  },
  {
    name: 'Requirements Analysis',
    category: 'Business Analysis',
    description: 'Decomposing user workflows, edge cases, and acceptance criteria.',
  },
  {
    name: 'Business Process Analysis',
    category: 'Business Analysis',
    description: 'Current-state process mapping, bottleneck diagnosis, and KPI design.',
  },
  {
    name: 'Client & Stakeholder Communication',
    category: 'Business Analysis',
    description: 'Bridging university, industry, and technical teams with structured reporting.',
  },
  // Technical
  {
    name: 'React.js & JavaScript',
    category: 'Technical',
    description: 'Building responsive SPAs, interactive analytics dashboards, and modern UIs.',
  },
  {
    name: 'Python & FastAPI',
    category: 'Technical',
    description: 'Backend APIs, automation scripting, and data/media pipeline integration.',
  },
  {
    name: 'SQL & PostgreSQL',
    category: 'Technical',
    description: 'Relational database schemas, integrity constraints, and performance querying.',
  },
  {
    name: 'HTML5, CSS3 & Git',
    category: 'Technical',
    description: 'Semantic web fundamentals, Tailwind CSS, and team Git branching workflows.',
  },
  // Tools
  {
    name: 'Notion & Trello',
    category: 'Tools',
    description: 'Sprint boards, PRD documentation hubs, and cross-team operational trackers.',
  },
  {
    name: 'Microsoft Excel & Google Workspace',
    category: 'Tools',
    description: 'KPI performance dashboards, SLA trackers, and stakeholder reporting suites.',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    description: 'Branch governance, pull-request reviews, issue tracking, and release workflows.',
  },
  {
    name: 'Figma',
    category: 'Tools',
    description: 'UI wireframing, interactive prototypes, and collaborative design handoffs.',
  },
];

export const softSkills = [
  {
    name: 'Leadership & Governance',
    detail: 'Guiding executive committees, setting strategic priorities, and mentoring junior officers.',
  },
  {
    name: 'Stakeholder Management',
    detail: 'Aligning faculty administration, national bodies, and industry partners on shared outcomes.',
  },
  {
    name: 'Cross-Functional Communication',
    detail: 'Translating cleanly between business requirements, designers, writers, and engineers.',
  },
  {
    name: 'Problem-Solving & Decision-Making',
    detail: 'Resolving operational and technical blockers systematically under tight timelines.',
  },
  {
    name: 'Conflict Resolution & Adaptability',
    detail: 'Maintaining clarity, cohesion, and momentum across fast-moving volunteer and tech teams.',
  },
  {
    name: 'Time & Priority Management',
    detail: 'Balancing honors coursework, executive leadership, and active software delivery.',
  },
];

export const educationHistory: EducationItem[] = [
  {
    institution: 'Sabaragamuwa University of Sri Lanka',
    credential: 'BSc. (Hons) in Computing and Information Systems',
    period: '2025 — Present',
    location: 'Faculty of Computing · Belihuloya, Sri Lanka',
    description:
      'Pursuing an honors degree focused on information systems, software engineering, database design, and technology management while serving as IEEE Student Branch Chairperson and Rotaract Director of Membership Development.',
    highlight: 'Current GPA: 3.5',
    logo: '/images/susl-logo.jpg',
    current: true,
  },
  {
    institution: 'Kegalu Vidyalaya',
    credential: 'G.C.E. Advanced Level · Physical Science Stream',
    period: '2018 — 2021',
    location: 'Kegalle, Sri Lanka',
    description:
      'Specialized in Combined Mathematics, Physics, and Chemistry—building the analytical discipline and quantitative problem-solving foundation supporting my computing and business analytics work.',
    highlight: 'Results: B, B, C',
    logo: '/images/kv-school.jpg',
  },
  {
    institution: 'Royal College Ruwanwella',
    credential: 'G.C.E. Ordinary Level',
    period: '2010 — 2019',
    location: 'Ruwanwella, Sri Lanka',
    description:
      'Completed Ordinary Level education while actively contributing to school leadership and co-curricular life as a Member of the Prefects Board and Member of the Western Band.',
    highlight: 'Prefects Board · Western Band',
    logo: '/images/rcc-school.jpg',
  },
  {
    institution: 'N.M. Perera Central College',
    credential: 'Primary Education',
    period: '2008 — 2010',
    location: 'Yatiyanthota, Sri Lanka',
    description:
      'Completed early primary education, establishing strong academic fundamentals and curiosity in science, technology, and school activities.',
    logo: '/images/nm-school.jpg',
  },
];

export const awards: AwardItem[] = [
  {
    title: 'Volunteer of the Month',
    issuer: 'Recognition for Leadership & Service Excellence',
    period: 'March 2026',
  },
  {
    title: 'IEEE IEEEXtreme 19th Edition',
    issuer: 'Global 24-Hour Competitive Programming Challenge · Participant',
    period: '2025 / 2026',
  },
  {
    title: 'IX’25 Designathon',
    issuer: 'IEEE Student Branch of IIT · Participant',
    period: '2025',
  },
];
