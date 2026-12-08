export type StudioRoute = '/' | '/work' | '/about' | '/services' | '/studio' | '/team' | '/contact';

export interface StudioService {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  headline: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  formOption: string;
}

export type DestinationWorldTheme =
  | 'editorial'
  | 'enterprise'
  | 'stone'
  | 'slate'
  | 'sage'
  | 'midnight'
  | 'sunlight';

export interface StudioWorkItem {
  id: string;
  index: string;
  visible: boolean;
  lotLabel: string;
  pavilionName: string;
  title: string;
  discipline: string;
  category: 'Web Development' | 'Mobile Apps' | 'UI/UX Design' | 'Digital Branding';
  year: string;
  focus: string;
  summary: string;
  architecture: string;
  craftDetails: string;
  deliverables: string[];
  features?: string[];
  workflowSteps?: string[];
  worldTheme: DestinationWorldTheme;
  facadeType: 'editorial' | 'enterprise' | 'boutique' | 'tower' | 'sanctuary' | 'hub' | 'press';
  image?: string;
  imageAlt?: string;
}

export interface ProcessStage {
  index: string;
  phase: 'Design' | 'Define' | 'Architect' | 'Deliver';
  headline: string;
  description: string;
  artifacts: string[];
}

export interface StudioDepartment {
  id: string;
  index: string;
  name: string;
  role: string;
  department: string;
  focus: string;
  capabilities: string[];
  handles: {
    label: string;
    href: string;
  }[];
}

export interface StudioFaq {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_CONTACT = {
  email: 'urbandesignerscontact@gmail.com',
  emailHref: 'mailto:urbandesignerscontact@gmail.com?subject=Project%20enquiry',
  phoneDisplay: '+91 78100 46223',
  phoneHref: 'tel:+917810046223',
  whatsappNumber: '917810046223',
  whatsappHref: 'https://wa.me/917810046223',
  whatsappInquiryHref:
    'https://wa.me/917810046223?text=Hi%20URBAN%20DESIGNERS%2C%20we%20would%20like%20to%20discuss%20a%20new%20project.',
  instagramHandle: '@urbandesigners07',
  instagramHref: 'https://www.instagram.com/urbandesigners07',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_studio_showcase_1796582654711.jpg',
  alt: 'URBAN DESIGNERS studio workspace wireframes',
};

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'web-development',
    index: '01',
    title: 'Website Development',
    shortLabel: 'Websites',
    headline: 'High-speed marketing platforms and interactive web products.',
    summary:
      'Custom React, TypeScript, and full-stack web architectures engineered for fast loading, responsive fluid grids, and clean search discoverability.',
    deliverables: [
      'Custom frontend & full-stack engineering',
      'Interactive motion & spatial product storytelling',
      'Technical SEO, accessibility & Core Web Vitals tuning',
    ],
    stack: ['React 19', 'TypeScript', 'Node / Express', 'Tailwind CSS'],
    formOption: 'Website Development',
  },
  {
    id: 'mobile-app-development',
    index: '02',
    title: 'Mobile App Development',
    shortLabel: 'Mobile Apps',
    headline: 'Native-feeling iOS and Android applications built for daily use.',
    summary:
      'End-to-end mobile engineering with intuitive thumb-zone ergonomics, smooth 60fps transitions, offline resilience, and reliable store deployment.',
    deliverables: [
      'iOS & Android cross-platform application builds',
      'API integration, auth & real-time state sync',
      'App Store & Google Play release preparation',
    ],
    stack: ['React Native', 'TypeScript', 'REST / GraphQL', 'Expo'],
    formOption: 'Mobile App Development',
  },
  {
    id: 'ui-ux-design',
    index: '03',
    title: 'UI/UX Design',
    shortLabel: 'UI/UX',
    headline: 'Interfaces structured for immediate comprehension and low friction.',
    summary:
      'Research-backed user flows, interactive Figma prototypes, and scalable design systems that bridge human clarity with engineering precision.',
    deliverables: [
      'Information architecture & user journey mapping',
      'High-contrast interface & interaction design',
      'Tokenized Figma component libraries',
    ],
    stack: ['Figma', 'Interactive Prototyping', 'Design Tokens', 'WCAG AA'],
    formOption: 'UI/UX Design',
  },
  {
    id: 'poster-graphic-design',
    index: '04',
    title: 'Poster & Graphic Design',
    shortLabel: 'Graphics',
    headline: 'Bold typographic posters, campaign art, and editorial print systems.',
    summary:
      'High-impact visual compositions for product launches, cultural events, and digital campaigns with unmistakable typographic hierarchy.',
    deliverables: [
      'Campaign key visuals & exhibition posters',
      'Editorial layout systems & print-ready art',
      'Custom iconography & geometric visual assets',
    ],
    stack: ['Editorial Grids', 'Custom Typography', 'Print & Digital Spec'],
    formOption: 'Poster & Graphic Design',
  },
  {
    id: 'social-media-management',
    index: '05',
    title: 'Social Media Management',
    shortLabel: 'Social Media',
    headline: 'Consistent visual storytelling and structured channel execution.',
    summary:
      'Cohesive content calendars, modular motion templates, and channel systems designed to keep modern brands sharp across every social touchpoint.',
    deliverables: [
      'Visual content direction & monthly calendars',
      'Motion reels, carousels & launch kits',
      'Audience engagement & performance reporting',
    ],
    stack: ['Content Systems', 'Motion Templates', 'Channel Strategy'],
    formOption: 'Social Media Management',
  },
  {
    id: 'digital-branding',
    index: '06',
    title: 'Digital Branding',
    shortLabel: 'Branding',
    headline: 'Distinctive brand identities built natively for screens and code.',
    summary:
      'Logo systems, color architecture, voice guidelines, and digital brand books crafted for startups and modern technology companies.',
    deliverables: [
      'Visual identity & wordmark construction',
      'Color, typography & motion language guidelines',
      'Complete digital brand asset kit',
    ],
    stack: ['Identity Systems', 'Art Direction', 'Brand Guidelines'],
    formOption: 'Digital Branding',
  },
];

export const STUDIO_WORK: StudioWorkItem[] = [
  {
    id: '1-by-2-studio',
    index: '01',
    visible: true,
    lotLabel: 'Photography Studio Website',
    pavilionName: '1 by 2 Studio',
    title: '1 by 2 Studio',
    discipline: 'Website Development · UI/UX Design',
    category: 'Web Development',
    year: 'Client Project',
    focus: 'Editorial Portfolio, Client Booking & Gallery Platform',
    summary:
      'A photography-focused digital experience uniting full-frame portfolio presentation, streamlined client booking, private proofing galleries, and studio administration.',
    architecture:
      'Asymmetrical editorial composition anchored in ink-and-paper contrast so every photograph and booking step commands deliberate visual space.',
    craftDetails:
      'Editorial black and warm neutral surfaces punctuated by crisp cobalt and yellow interactive cues.',
    deliverables: [
      'Photography-focused digital experience',
      'Portfolio presentation',
      'Booking workflow',
      'Client galleries',
      'Administrative functionality',
    ],
    features: [
      'Photography-focused digital experience',
      'Portfolio presentation',
      'Booking workflow',
      'Client galleries',
      'Administrative functionality',
    ],
    worldTheme: 'editorial',
    facadeType: 'editorial',
  },
  {
    id: 'tn-29-exports-services',
    index: '02',
    visible: true,
    lotLabel: 'Android & iOS Workforce App',
    pavilionName: 'TN 29 Exports & Services',
    title: 'TN 29 Exports & Services',
    discipline: 'Mobile App Development · UI/UX Design',
    category: 'Mobile Apps',
    year: 'Client Project',
    focus: 'Employee Attendance & Workforce Management (Android & iOS)',
    summary:
      'An employee attendance and management mobile application for Android and iOS built around biometric attendance sync, supervisor approvals, task tracking, and team reminders.',
    architecture:
      'Structured operational layout pairing clear permission flows with linear progression from daily check-in through supervisor approval and task completion.',
    craftDetails:
      'Cobalt, white, yellow, and warm neutral interface framing daily attendance, approvals, and employee task coordination.',
    deliverables: [
      'Biometric attendance integration',
      'Manager-controlled attendance',
      'Backup attendance requests',
      'Approval workflows',
      'Employee task management',
      'Birthday reminders',
    ],
    features: [
      'Biometric attendance integration',
      'Manager-controlled attendance',
      'Backup attendance requests',
      'Approval workflows',
      'Employee task management',
      'Birthday reminders',
    ],
    workflowSteps: ['Attendance', 'Approval', 'Tasks'],
    worldTheme: 'enterprise',
    facadeType: 'enterprise',
  },
  // Legacy sample entries preserved in source without deletion; hidden from UI via visible: false
  {
    id: 'atelier-commerce-mobile',
    index: '03',
    visible: false,
    lotLabel: 'Sample 01 · Commerce Ave',
    pavilionName: 'Commerce Flagship',
    title: 'Commerce Mobile Architecture',
    discipline: 'Mobile App Development · UI/UX Design',
    category: 'Mobile Apps',
    year: 'Sample',
    focus: 'Thumb-First Retail Experience',
    summary:
      'An editorial mobile storefront exploration centered on tactile product inspection, crisp typographic spacing, and a streamlined checkout flow.',
    architecture:
      'Designed around one-handed navigation zones with persistent bag state and minimal step depth between discovery and payment.',
    craftDetails:
      'High-contrast product photography paired with restrained ink-on-stone typography and instant gesture feedback.',
    deliverables: ['Mobile UX Flows', 'iOS & Android UI Kit', 'Interactive Prototype'],
    worldTheme: 'stone',
    facadeType: 'boutique',
    image: '/src/assets/images/work_mobile_commerce_1796582655795.jpg',
    imageAlt: 'Flagship smartphone displaying a retail mobile app interface on slate stone',
  },
  {
    id: 'treasury-analytics-web',
    index: '04',
    visible: false,
    lotLabel: 'Sample 02 · Exchange Row',
    pavilionName: 'Treasury Tower',
    title: 'Real-Time Financial Workspace',
    discipline: 'Website Development · UI/UX Design',
    category: 'Web Development',
    year: 'Sample',
    focus: 'High-Density Data Clarity',
    summary:
      'A financial dashboard interface built to keep tabular asset metrics, allocation charts, and activity logs legible at a glance.',
    architecture:
      'Structured using tabular numeric discipline, modular bento panels, and clear visual separation between primary portfolio totals and secondary drills.',
    craftDetails:
      'Low-glare charcoal surface calibration with high-contrast data ink and accessible chart legends.',
    deliverables: ['Web Interface Design', 'Data Visualization Spec', 'React Component Architecture'],
    worldTheme: 'slate',
    facadeType: 'tower',
    image: '/src/assets/images/work_fintech_web_1796582655860.jpg',
    imageAlt: 'Dark financial analytics workspace displayed on a frameless studio monitor',
  },
  {
    id: 'patient-care-portal',
    index: '05',
    visible: false,
    lotLabel: 'Sample 03 · Courtyard Walk',
    pavilionName: 'Clinical Sanctuary',
    title: 'Calm Clinical & Patient Portal',
    discipline: 'UI/UX Design · Design Systems',
    category: 'UI/UX Design',
    year: 'Sample',
    focus: 'Accessible Service Architecture',
    summary:
      'A cross-device patient interface simplifying telehealth session access, prescription refills, and diagnostic results into a single screen.',
    architecture:
      'Eliminates nested menus in favor of chronological action cards and plain-language status indicators.',
    craftDetails:
      'Verified WCAG AA typography scaling across tablet and desktop viewports.',
    deliverables: ['UX Audit', 'Tablet & Web UI', 'Accessibility Guidelines'],
    worldTheme: 'sage',
    facadeType: 'sanctuary',
    image: '/src/assets/images/work_healthtech_portal_1796582656677.jpg',
    imageAlt: 'Tablet flat-lay displaying a calm healthcare patient portal interface',
  },
  {
    id: 'fleet-telemetry-console',
    index: '06',
    visible: false,
    lotLabel: 'Sample 04 · Transit Bridge',
    pavilionName: 'Mobility Hub',
    title: 'Urban EV Fleet Telemetry Console',
    discipline: 'Website Development · Product Engineering',
    category: 'Web Development',
    year: 'Sample',
    focus: 'Geospatial Operations UI',
    summary:
      'An operational web console uniting live vehicle location layers, battery readiness indicators, and maintenance triage.',
    architecture:
      'Built for rapid visual scanning on wide studio displays with prioritized alert queues and split-pane telemetry.',
    craftDetails:
      'Precision monospace telemetry paired with restrained slate spatial mapping.',
    deliverables: ['Operations Dashboard UI', 'Web Application', 'Alert Hierarchy'],
    worldTheme: 'midnight',
    facadeType: 'hub',
    image: '/src/assets/images/work_mobility_platform_1796582657032.jpg',
    imageAlt: 'Urban mobility fleet telemetry web interface on a brushed aluminum display',
  },
  {
    id: 'kinetic-brand-poster-system',
    index: '07',
    visible: false,
    lotLabel: 'Sample 05 · Foundry Corner',
    pavilionName: 'Poster Press',
    title: 'Monolith Typography & Poster System',
    discipline: 'Poster & Graphic Design · Digital Branding',
    category: 'Digital Branding',
    year: 'Sample',
    focus: 'Editorial Identity System',
    summary:
      'An experimental identity and poster series exploring oversized display grotesques, strict modular grids, and high-contrast layouts.',
    architecture:
      'Built on a strict 12-column Swiss-inspired grid adaptable across print posters, social launch carousels, and web hero lockups.',
    craftDetails:
      'High-contrast typography with strict modular indexing.',
    deliverables: ['Brand Identity System', 'Poster Series', 'Social Launch Kit'],
    worldTheme: 'sunlight',
    facadeType: 'press',
  },
];

export const ABOUT_BREAKDOWN = [
  {
    index: '01',
    title: 'Design',
    tone: 'cobalt' as const,
    tilt: '-rotate-2',
    detail:
      'Distinctive visual identities, editorial interfaces, and responsive product layouts crafted with unmistakable hierarchy.',
  },
  {
    index: '02',
    title: 'Define',
    tone: 'yellow' as const,
    tilt: 'rotate-1',
    detail:
      'Clear product scope, information architecture, and focused workflows built around real business operations.',
  },
  {
    index: '03',
    title: 'Deliver',
    tone: 'black' as const,
    tilt: '-rotate-1',
    detail:
      'Production-ready web platforms, Android & iOS applications, and modular design systems built to run reliably.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    phase: 'Define',
    headline: 'Audit goals, audience friction, and technical scope.',
    description:
      'Every project opens with direct alignment on what the product must accomplish—clarifying positioning, user flows, and release milestones.',
    artifacts: ['Creative & Technical Brief', 'Information Architecture', 'Milestone Plan'],
  },
  {
    index: '02',
    phase: 'Architect',
    headline: 'Map wireframes, systems, and brand foundations.',
    description:
      'We construct structural layouts, navigation logic, and visual hierarchy before styling—ensuring clarity never comes at the expense of visual craft.',
    artifacts: ['Interactive Wireflows', 'Design Token Foundation', 'Engineering Blueprint'],
  },
  {
    index: '03',
    phase: 'Design',
    headline: 'Execute editorial UI, motion, and brand polish.',
    description:
      'Typography, asymmetrical compositions, micro-interactions, and responsive breakpoints are refined down to individual pixels and frame timings.',
    artifacts: ['High-Fidelity Screens', 'Art & Motion Direction', 'Component Specifications'],
  },
  {
    index: '04',
    phase: 'Deliver',
    headline: 'Ship clean, tested production code ready to scale.',
    description:
      'We build with modern React, TypeScript, and mobile frameworks—delivering fast load times, accessible markup, and clean handoff.',
    artifacts: ['Production Build', 'Cross-Device QA', 'Documentation & Support'],
  },
];

export const STUDIO_STORY = {
  tagline: 'Design. Define. Deliver.',
  story:
    'Urban Designers is a digital product studio for UI/UX, web, and mobile. We work directly with founders, startups, and growing businesses to build fast websites, apps, and brand systems that look unmistakable and run reliably in production.',
  vision:
    'Clarity before complexity—creating digital products where thoughtful art direction and disciplined engineering belong together.',
  mission:
    'Turn complex product ideas into approachable, high-performing experiences across web, mobile, UI/UX, and visual branding.',
  approach: [
    {
      index: '01',
      title: 'Clarity Before Complexity',
      detail:
        'We simplify sprawling product ideas into crisp, navigable flows so visitors understand your offering within seconds.',
    },
    {
      index: '02',
      title: 'Design-Led Engineering',
      detail:
        'Designers and developers collaborate from day one so typography, layout geometry, and motion survive intact into shipped code.',
    },
    {
      index: '03',
      title: 'Full Ownership & Transparency',
      detail:
        'Clean TypeScript repositories, documented design tokens, and direct demos keep your team in full control from day one.',
    },
    {
      index: '04',
      title: 'Responsive Everywhere',
      detail:
        'Every interface is intentionally sculpted for desktop monitors, tablets, iPhones, and Android phones—never scaled down as an afterthought.',
    },
  ],
};

export const TEAM_PRACTICES: StudioDepartment[] = [
  {
    id: 'creative-direction',
    index: '01',
    name: 'Creative Direction & UI/UX',
    role: 'Product Architecture & Interface Craft',
    department: 'Design Studio',
    focus:
      'Leads visual direction, information architecture, interactive prototyping, and accessibility across web and mobile products.',
    capabilities: ['Product Strategy', 'UI/UX Systems', 'Interaction Design'],
    handles: [
      { label: 'Instagram', href: STUDIO_CONTACT.instagramHref },
      { label: 'WhatsApp', href: STUDIO_CONTACT.whatsappHref },
    ],
  },
  {
    id: 'web-engineering',
    index: '02',
    name: 'Web & Interactive Engineering',
    role: 'Frontend Systems & Full-Stack Delivery',
    department: 'Engineering Lab',
    focus:
      'Builds production React, TypeScript, and Node/Express web experiences tuned for speed, accessibility, and maintainability.',
    capabilities: ['React & TypeScript', 'Full-Stack APIs', 'Performance Tuning'],
    handles: [
      { label: 'Instagram', href: STUDIO_CONTACT.instagramHref },
      { label: 'WhatsApp', href: STUDIO_CONTACT.whatsappHref },
    ],
  },
  {
    id: 'mobile-systems',
    index: '03',
    name: 'Mobile App Engineering',
    role: 'iOS & Android Product Builds',
    department: 'Mobile Unit',
    focus:
      'Designs and ships cross-platform mobile applications engineered for smooth gestures, clean state management, and reliable releases.',
    capabilities: ['iOS & Android', 'Mobile UX', 'Release Engineering'],
    handles: [
      { label: 'Instagram', href: STUDIO_CONTACT.instagramHref },
      { label: 'WhatsApp', href: STUDIO_CONTACT.whatsappHref },
    ],
  },
  {
    id: 'brand-graphic-social',
    index: '04',
    name: 'Digital Branding, Posters & Social',
    role: 'Visual Identity & Campaign Execution',
    department: 'Brand & Growth',
    focus:
      'Shapes brand systems, bold poster typography, launch assets, and cohesive social media presence for growing brands.',
    capabilities: ['Digital Branding', 'Poster Art', 'Social Systems'],
    handles: [
      { label: 'Instagram', href: STUDIO_CONTACT.instagramHref },
      { label: 'WhatsApp', href: STUDIO_CONTACT.whatsappHref },
    ],
  },
];

export const STUDIO_FAQS: StudioFaq[] = [
  {
    id: 'faq-ownership',
    question: 'Do we receive full source code and Figma ownership?',
    answer:
      'Yes. Every engagement includes complete ownership of the Figma design files, design tokens, and production source code repository upon delivery.',
  },
  {
    id: 'faq-process',
    question: 'How do we collaborate during a project?',
    answer:
      'We work in transparent milestones—Design, Define, Architect, Deliver—with direct access to the designers and engineers building your product.',
  },
  {
    id: 'faq-retainer',
    question: 'Can URBAN DESIGNERS support ongoing social media and design updates?',
    answer:
      'Yes. Beyond one-time product launches, we collaborate with teams on ongoing social media management, campaign poster series, and iterative UI/web updates.',
  },
];

export const SERVICE_OPTIONS = [
  'Website Development',
  'Mobile App Development',
  'UI/UX Design',
  'Poster & Graphic Design',
  'Social Media Management',
  'Digital Branding',
  'Full Product Partnership',
];
