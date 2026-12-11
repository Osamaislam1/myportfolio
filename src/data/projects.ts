export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  category: 'fullstack' | 'backend' | 'frontend';
}

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
] as const;

export const projects: Project[] = [
  {
    id: 1,
    title: 'MeinHaus',
    description: 'AI-first online general contractor platform for Canadian home renovations',
    longDescription:
      'A full-scale renovation management platform that acts as an online general contractor. Homeowners submit projects through an online quoting system, receive structured pricing, and track the work to completion, while registered contractors apply for matched projects through a separate professional portal. Includes payment protection, project management, and a trust-scoring system for professionals.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Livewire', 'JavaScript', 'REST API'],
    features: [
      'Online quote system with photo, and scope capture',
      'Contractor portal with credential review and project bidding',
      'Project tracking dashboards for homeowners and staff',
      'Service-area, gallery, blog, and FAQ content management',
    ],
    liveUrl: 'https://meinhaus.ca/',
    category: 'fullstack',
  },
  {
    id: 2,
    title: 'FTscout',
    description: 'AI-powered football scouting platform for scouts, coaches, and agents',
    longDescription:
      'A professional football scouting platform bringing scouts, coaches, sporting directors, and agents onto one system. Combines AI-driven player search with multilingual scouting reports and player management tools, with role-based access tailored to each type of football professional.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'REST API', 'OpenAI API', 'JavaScript'],
    features: [
      'AI-assisted player search and talent discovery',
      'Multilingual scouting report generation',
      'Role-based dashboards for scouts, coaches, directors, and agents',
      'Player profile and squad management tools',
      'Secure authentication with per-role permissions',
    ],
    liveUrl: 'https://ftscout.com/',
    category: 'fullstack',
  },
  {
    id: 3,
    title: 'Agency Dashboard',
    description: 'Internal dashboard for running a digital marketing team, with SEO reporting and keyword tracking',
    longDescription:
      'A custom internal tool for a digital marketing agency, built with Laravel, React, Inertia.js and MySQL. The team onboards clients and team members, connects Google Analytics, Google Search Console and Google Business Profile, creates SEO reports, and schedules automated reports built from that data. Keyword tracking uses Google Keyword Planner, and backlink and SERP data comes from DataForSEO.',
    technologies: ['Laravel', 'React', 'Inertia.js', 'MySQL', 'Google APIs', 'DataForSEO'],
    features: [
      'Client and team member onboarding for the marketing team',
      'Google Analytics, Search Console and Business Profile connections',
      'SEO work reports, plus scheduled automated reports from live data',
      'Keyword tracking with Google Keyword Planner',
      'Backlink and SERP data from DataForSEO',
    ],
    category: 'fullstack',
  },
  {
    id: 4,
    title: 'Facebook Ads Scraper',
    description: 'Competitor ad research tool built on the Meta Ads Library with Playwright',
    longDescription:
      'An internal competitor research tool that automates collecting and analyzing advertising campaigns from the Meta (Facebook) Ads Library. Playwright-based browser workflows gather ad creatives and campaign data at scale, and AI models rate the creatives against defined criteria and turn competitor data into insights and new creative ideas.',
    technologies: ['Playwright', 'Node.js', 'AI/LLM APIs', 'Web Scraping'],
    features: [
      'Automated ad discovery from the Meta Ads Library',
      'Browser automation with Playwright to collect creatives and ad data at scale',
      'AI rating of ad creatives against defined criteria',
      'Insights generated from competitor advertising data',
      'AI-assisted creative generation from analyzed ads',
    ],
    category: 'backend',
  },
  {
    id: 5,
    title: 'CRM',
    description: 'Customer relationship management app with a React frontend and Laravel backend',
    longDescription:
      'A CRM web application built as a single-page experience with React and Inertia.js on the frontend and Laravel powering the backend, letting teams manage customers and their day-to-day sales work from one place.',
    technologies: ['React', 'Inertia.js', 'Laravel', 'PHP'],
    features: [
      'React and Inertia.js frontend with an SPA-like experience',
      'Laravel backend handling data, validation, and business logic',
      'Customer records and activity in one place',
      'Role-based access for team members',
    ],
    category: 'fullstack',
  },
  {
    id: 6,
    title: 'MCP Servers',
    description: 'Model Context Protocol servers that connect AI assistants to real tools and data',
    longDescription:
      'Custom MCP (Model Context Protocol) servers that expose application data and actions as tools AI assistants can call, so assistants like Claude can read from and work with business systems directly.',
    technologies: ['MCP', 'LLM Function Calling', 'REST API'],
    features: [
      'Application data and actions exposed as MCP tools',
      'Lets AI assistants call business systems directly',
      'Integrations with existing REST APIs',
    ],
    category: 'backend',
  },
  {
    id: 7,
    title: 'MashBricks',
    description: 'Interior Estimation & Admin Platform with React frontend',
    longDescription:
      'A full-stack interior design and home services platform featuring interactive estimation tools with complex pricing logic and real-time calculations.',
    technologies: ['Laravel', 'Inertia', 'React', 'TypeScript', 'MySQL'],
    features: [
      'Interior Estimate Calculator with dynamic pricing',
      'Painting Cost Estimator with real-time calculations',
      'SPA-like user experience with React and Inertia.js',
      'Admin dashboards for managing estimates and workflows',
      'Complex pricing logic and dynamic form handling',
    ],
    liveUrl: 'https://mashbricks.com',
    category: 'fullstack',
  },
  {
    id: 8,
    title: 'Riverina Raptors FC',
    description: 'Football club website for the NSW Riverina region with news and galleries',
    longDescription:
      'A dynamic football club website showcasing the Riverina Raptors, a club bringing together the best talent from the NSW Country Riverina to compete on a national platform. Covers club news, match galleries, team and department structures, sponsor placements, and governance policies.',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'News and article publishing with dated archives',
      'Match and event photo galleries',
      'Teams, associations, and department listings',
      'Sponsor showcase with tiered placement',
      'Club policy and governance document pages',
    ],
    liveUrl: 'https://riverinaraptors.com.au/',
    category: 'fullstack',
  },
  {
    id: 9,
    title: 'Football Club Website',
    description: 'Dynamic website for Griffith City FC with Admin Panel and Coach Portal',
    longDescription:
      'Developed a dynamic website for Griffith City FC, integrating an Admin Panel and Coach Portal to streamline operations and enhance engagement. The platform ensures efficient match scheduling, event management, news updates, and media uploads.',
    technologies: ['PHP', 'JavaScript', 'MySQL', 'HTML'],
    features: [
      'Admin Panel for match scheduling, team line-ups, venues, scores, and player stats',
      'Event management with descriptions, dates, locations, and multimedia',
      'News publishing and media uploads (photos, videos)',
      'Coach Portal for profile management and collaboration',
      'Real-time updates for fans and staff',
    ],
    liveUrl: 'https://griffithcityfc.com.au/',
    category: 'fullstack',
  },
  {
    id: 10,
    title: 'Link Shortener',
    description: 'Convert long URLs into short links with QR code generation',
    longDescription:
      'A powerful link shortener built using core PHP and MySQL. It provides an easy way to create and manage shortened URLs, link lists, QR codes, and clipboard sharing.',
    technologies: ['Core PHP', 'MySQL', 'JavaScript'],
    features: [
      'Short links: Convert long URLs into individual short links',
      'Link list: Create personal link collections',
      'QR code: Generate QR codes and download them for free',
      'Clipboard: Share text snippets, codes or any content',
    ],
    liveUrl: 'https://link10.de',
    category: 'backend',
  },
];
