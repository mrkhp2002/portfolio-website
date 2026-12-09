export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  status: 'Completed' | 'Upcoming';
  client: string;
  role: string;
  category: string;
  summary: string;
  description: string;
  uiUxApproach: string;
  stack: string[];
  highlights: string[];
  image: string;
}

export interface ExperienceRole {
  title: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  category: string;
  orgLink?: string;
  orgLinkLabel?: string;
  image: string;
  imageAlt: string;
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

export interface TechnicalSkill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Design';
  level: 'Expert' | 'Advanced' | 'Intermediate' | 'Foundational';
  description: string;
}

export interface VisualFrame {
  id: string;
  src: string;
  title: string;
  context: string;
  category: string;
  aspect: 'wide' | 'portrait' | 'standard';
}

export const profile = {
  name: 'Kanchana Piyasekara',
  shortName: 'Kanchana P.',
  roleLine: 'Computing & Information Systems Undergraduate · Visual Storyteller',
  tagline: 'Bridging computing systems and visual storytelling.',
  heroIntro:
    'BSc (Hons) Computing & Information Systems undergraduate at Sabaragamuwa University of Sri Lanka, founder of KHP Photography, and media lead across national student and community organizations.',
  aboutLead:
    'I work at the intersection of software, visual media, and team leadership—building clean digital experiences while directing photography and content strategy for academic, corporate, and national community initiatives.',
  aboutBody:
    'Through leadership roles at KHP Photography, Sasnaka Sansada Foundation, the IEEE Student Branch of SUSL, and Sundara Belihuloya Media Crew, I pair technical fluency with clear visual communication. Whether architecting a web application or coordinating multi-photographer coverage for large-scale events, I focus on detail, purposeful design, and measurable impact.',
  email: 'kanchanaz2002@gmail.com',
  phone: '+94 77 658 2717',
  location: 'Sabaragamuwa University of Sri Lanka · Yatiyanthota',
  availability: 'Open to software internships, creative collaborations & media inquiries',
  cvPath: '/CV.pdf',
  cvDownloadName: 'Kanchana_Piyasekara_CV.pdf',
  languages: ['English', 'Sinhala'],
  profilePhoto: '/images/profile-photo.jpg',
  aboutPhoto: '/images/about-photo.jpg',
  communityPhoto: '/images/about-bg.jpg',
  socials: [
    {
      label: 'Sasnaka Sansada',
      href: 'https://www.linkedin.com/company/sasnaka/posts/?feedView=all',
      kind: 'linkedin' as const,
    },
    {
      label: 'Sundara Belihuloya Media',
      href: 'https://www.facebook.com/share/177kLXS5wz/',
      kind: 'facebook' as const,
    },
    {
      label: 'Email',
      href: 'mailto:kanchanaz2002@gmail.com',
      kind: 'email' as const,
    },
  ],
};

export const impactMetrics = [
  { value: '25+', label: 'Corporate & Community Events Covered' },
  { value: '04', label: 'Active Leadership & Media Roles' },
  { value: '03', label: 'Software & Web Initiatives' },
  { value: '02', label: 'Languages · English & Sinhala' },
];

export const projects: ProjectItem[] = [
  {
    id: 'khp-studios',
    index: '01',
    title: 'KHP Studios Website',
    year: '2024',
    status: 'Completed',
    client: 'KHP Photography',
    role: 'Founder & Full-Stack Developer',
    category: 'Web Application & Brand',
    summary:
      'A custom photography studio platform featuring a curated high-resolution gallery, service packages, and streamlined client booking workflow.',
    description:
      'Designed and built from the ground up for KHP Photography to showcase event and portrait portfolios and convert inquiries into bookings. The architecture combines a responsive React frontend with a Node.js backend to manage client submissions and scheduling.',
    uiUxApproach:
      'Minimalist, image-first editorial design that keeps full visual focus on photography. Engineered with lazy-loaded media galleries for fast mobile browsing and a low-friction multi-step inquiry flow.',
    stack: ['React', 'Node.js', 'Tailwind CSS', 'REST API'],
    highlights: [
      'High-resolution lazy-loaded event & portrait showcase',
      'Structured client inquiry and event booking workflow',
      'Brand-aligned typography and mobile-first responsiveness',
    ],
    image: '/images/work-khp-bg.jpg',
  },
  {
    id: 'portfolio-website',
    index: '02',
    title: 'Editorial Portfolio Platform',
    year: '2025',
    status: 'Completed',
    client: 'Personal Project',
    role: 'Designer & Frontend Engineer',
    category: 'Design System & Web',
    summary:
      'An editorial light-mode portfolio uniting software engineering case studies, leadership history, and visual storytelling under one cohesive design system.',
    description:
      'Built with React, TypeScript, Vite, and Tailwind CSS to present both technical depth and creative photography work cleanly. Structured around a modular data layer so case studies, roles, and gallery work remain effortless to evolve.',
    uiUxApproach:
      'Warm museum-paper palette paired with serif/sans typographic contrast, generous whitespace, clear section rhythm, and accessible interactive drawers without heavy visual clutter.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    highlights: [
      'Modular TypeScript data architecture & Vercel SPA deployment',
      'Interactive case-study drawer and full-screen photo lightbox',
      'Direct local asset optimization and one-click CV download',
    ],
    image: '/images/about-bg.jpg',
  },
  {
    id: 'aquaflow-db',
    index: '03',
    title: 'AquaFlow DB',
    year: '2026',
    status: 'Upcoming',
    client: 'National Water Board (Conceptual)',
    role: 'Lead Full-Stack Developer',
    category: 'Information Systems',
    summary:
      'An integrated water utility platform unifying project databases, public bill payment portals, and offline-first field meter reading.',
    description:
      'A conceptual enterprise information system designed to digitize end-to-end operations for a national water authority—connecting centralized PostgreSQL project records, citizen billing portals, and mobile data capture for field meter readers.',
    uiUxApproach:
      'Tailored around three distinct user journeys: a high-clarity administrative dashboard for analysts, a transparent payment experience for the public, and a resilient offline-first interface for field technicians.',
    stack: ['TypeScript', 'React', 'PostgreSQL', 'Node.js', 'UI/UX Systems'],
    highlights: [
      'Unified relational schema for projects, billing, and meter telemetry',
      'Three role-specific interfaces: Admin, Public Portal, and Field App',
      'Offline-first workflow design for low-connectivity field regions',
    ],
    image: '/images/work-ieee-bg.jpg',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'khp-photography',
    organization: 'KHP Photography',
    category: 'Creative Studio & Entrepreneurship',
    image: '/images/work-khp-bg.jpg',
    imageAlt: 'Editorial portrait session photographed under KHP Photography',
    roles: [
      {
        title: 'Founder & Lead Photographer',
        period: '2022 — Present',
        description:
          'Founded and operate a client-focused photography and visual content studio covering corporate, academic, and community events across Sri Lanka.',
        highlights: [
          'Directed end-to-end creative workflows across 20+ corporate, academic, and community events.',
          'Lead client consultations, on-location art direction, and post-production delivery.',
          'Built consistent visual identities that help organizations document and elevate flagship milestones.',
        ],
      },
    ],
  },
  {
    id: 'sasnaka-sansada',
    organization: 'Sasnaka Sansada Foundation',
    category: 'National Volunteer Organization',
    orgLink: 'https://www.linkedin.com/company/sasnaka/posts/?feedView=all',
    orgLinkLabel: 'View on LinkedIn',
    image: '/images/work-sasnaka-bg.jpg',
    imageAlt: 'Sasnaka Sansada engraved brass plaque framed with lotus blossoms',
    roles: [
      {
        title: 'Co-Head, Photography Division · Profiling & Corporate Affairs Pillar',
        period: '2022 — Present',
        description:
          'Co-lead strategic planning and execution for photographic documentation across the foundation’s large-scale national programs.',
        highlights: [
          'Oversee event photography, visual documentation, and brand-aligned promotional media.',
          'Coordinate and mentor volunteer photographers while managing coverage schedules and briefs.',
        ],
      },
      {
        title: 'Volunteer Educator · Ganitha Saviya Project',
        period: 'Jan 2024 — Present',
        description:
          'Teach GCE O/L mathematics to students in underserved communities to bridge educational opportunity gaps.',
        highlights: [
          'Develop accessible lesson plans and supplementary problem-solving materials for national exam readiness.',
        ],
      },
    ],
  },
  {
    id: 'ieee-susl',
    organization: 'IEEE Student Branch of SUSL',
    category: 'Technical Community & Leadership',
    image: '/images/work-ieee-bg.jpg',
    imageAlt: 'IEEE Advancing Technology for Humanity banner',
    roles: [
      {
        title: 'Committee Member & Faculty Coordinator (22/23 Batch)',
        period: 'Sep 2024 — Present',
        description:
          'Act as the primary liaison between the IEEE executive committee and computing undergraduates at Sabaragamuwa University of Sri Lanka.',
        highlights: [
          'Increased student engagement across technical workshops, volunteering drives, and branch events.',
          'Recruited, coordinated, and motivated batchmates to participate actively in IEEE initiatives.',
        ],
      },
    ],
  },
  {
    id: 'sundara-belihuloya',
    organization: 'Sundara Belihuloya Media Crew',
    category: 'University Media & Production',
    orgLink: 'https://www.facebook.com/share/177kLXS5wz/',
    orgLinkLabel: 'View Media Crew Page',
    image: '/images/work-sb-bg.jpg',
    imageAlt: 'Sundara Belihuloya Media Crew cultural festival coverage collage',
    roles: [
      {
        title: 'Photographer & Batch Coordinator',
        period: 'Jul 2025 — Present',
        description:
          'Lead media coordination for the 22/23 batch while serving as a lead event photographer capturing university life.',
        highlights: [
          'Aligned team content calendars with major academic conferences and cultural festivals.',
          'Photographed 5+ flagship campus events for official university publications, social media, and archives.',
        ],
      },
    ],
  },
];

export const technicalSkills: TechnicalSkill[] = [
  {
    name: 'JavaScript (ES6+)',
    category: 'Frontend',
    level: 'Expert',
    description: 'Asynchronous patterns, modular architecture, and modern browser APIs.',
  },
  {
    name: 'React & Next.js',
    category: 'Frontend',
    level: 'Advanced',
    description: 'Component-driven interfaces, state architecture, and performant SPAs.',
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    level: 'Advanced',
    description: 'Type-safe domain models and maintainable large-scale frontend codebases.',
  },
  {
    name: 'HTML5 & CSS3',
    category: 'Frontend',
    level: 'Expert',
    description: 'Semantic, accessible markup and responsive CSS Grid / Flexbox layouts.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 'Expert',
    description: 'Systematic design tokens and rapid editorial UI engineering.',
  },
  {
    name: 'Node.js & Express',
    category: 'Backend',
    level: 'Intermediate',
    description: 'RESTful API design, server workflows, and full-stack integrations.',
  },
  {
    name: 'Python',
    category: 'Backend',
    level: 'Intermediate',
    description: 'Automation scripting, data handling, and lightweight Flask services.',
  },
  {
    name: 'PostgreSQL / SQL',
    category: 'Backend',
    level: 'Intermediate',
    description: 'Relational schema design, normalization, and analytical querying.',
  },
  {
    name: 'MongoDB',
    category: 'Backend',
    level: 'Foundational',
    description: 'Document-oriented modeling for flexible application prototypes.',
  },
  {
    name: 'UI/UX Design',
    category: 'Design',
    level: 'Advanced',
    description: 'User-centered flows, editorial hierarchy, and responsive interaction design.',
  },
  {
    name: 'Figma',
    category: 'Design',
    level: 'Expert',
    description: 'Wireframing, high-fidelity mockups, interactive prototypes, and design systems.',
  },
];

export const mediaAndLeadershipSkills = [
  {
    name: 'Photography & Visual Direction',
    detail: 'Event, corporate, portrait, and cultural storytelling under KHP Photography and campus media.',
  },
  {
    name: 'Content Coordination & Digital Strategy',
    detail: 'End-to-end editorial planning, brand-aligned campaigns, and social media publishing.',
  },
  {
    name: 'Project & Event Management',
    detail: 'Scheduling, logistics, stakeholder communication, and timely delivery across multi-team programs.',
  },
  {
    name: 'Team Leadership & Mentoring',
    detail: 'Guiding volunteer photographers, student cohorts, and cross-functional committees.',
  },
  {
    name: 'Digital Marketing & Graphic Design',
    detail: 'Promotional visuals, audience growth, and cohesive campaign messaging.',
  },
  {
    name: 'Effective Communication',
    detail: 'Public speaking, client consultations, faculty coordination, and mathematics instruction.',
  },
];

export const educationHistory: EducationItem[] = [
  {
    institution: 'Sabaragamuwa University of Sri Lanka',
    credential: 'BSc (Hons) in Computing & Information Systems',
    period: '2024 — Present',
    location: 'Faculty of Computing · Belihuloya',
    description:
      'Pursuing an honors degree focused on software engineering, information systems, database architecture, and human-computer interaction, while actively leading within IEEE SUSL and campus media.',
    highlight: 'Undergraduate · Current',
    current: true,
  },
  {
    institution: 'Kegalu Vidyalaya',
    credential: 'G.C.E. Advanced Level · Physical Science Stream',
    period: '2019 — 2022',
    location: 'Kegalle, Sri Lanka',
    description:
      'Completed the Physical Science curriculum in Combined Mathematics, Physics, and Chemistry, building rigorous quantitative reasoning and analytical problem-solving foundations.',
    highlight: 'G.C.E. A/L Results: B, B, C',
    logo: '/images/kv-school.jpg',
  },
  {
    institution: 'Ruwanwella Royal College',
    credential: 'G.C.E. Ordinary Level',
    period: 'Class of 2018',
    location: 'Ruwanwella, Sri Lanka',
    description:
      'Completed O/L education while serving as Secretary of the Science Society—organizing the annual science fair and coordinating student teams and faculty.',
    highlight: 'Secretary, Science Society',
    logo: '/images/rcc-school.jpg',
  },
  {
    institution: 'N.M. Perera Central College',
    credential: 'Primary & Junior Secondary Education',
    period: 'Class of 2010',
    location: 'Yatiyanthota, Sri Lanka',
    description:
      'Built early academic fundamentals where first exposure to school media projects and IT coursework sparked a lasting interest in technology and visual creativity.',
    logo: '/images/nm-school.jpg',
  },
];

export const visualFrames: VisualFrame[] = [
  {
    id: 'khp-editorial',
    src: '/images/work-khp-bg.jpg',
    title: 'Woodland Editorial Session',
    context: 'KHP Photography · Studio Direction',
    category: 'Editorial',
    aspect: 'wide',
  },
  {
    id: 'sasnaka-ceremony',
    src: '/images/work-sasnaka-bg.jpg',
    title: 'Sasnaka Sansada Ceremonial Detail',
    context: 'Sasnaka Sansada Foundation · Photography Division',
    category: 'Documentary',
    aspect: 'standard',
  },
  {
    id: 'susl-community',
    src: '/images/about-bg.jpg',
    title: 'Computing Faculty Batch Gathering',
    context: 'Sabaragamuwa University of Sri Lanka · ©KHP Photography',
    category: 'Community',
    aspect: 'wide',
  },
  {
    id: 'sb-cultural',
    src: '/images/work-sb-bg.jpg',
    title: 'Campus Cultural Festival Coverage',
    context: 'Sundara Belihuloya Media Crew · Live Performance',
    category: 'Events',
    aspect: 'standard',
  },
  {
    id: 'public-speaking',
    src: '/images/about-photo.jpg',
    title: 'Student Session & Community Facilitation',
    context: 'Faculty & Volunteer Coordination',
    category: 'Leadership',
    aspect: 'portrait',
  },
];
