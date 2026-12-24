import type { ProjectProps } from '@/types/types'

export const featuredProjects: ProjectProps[] = [
  {
    title: 'AI Support Copilot',
    imgUrl: 'https://i.postimg.cc/4d061Mn7/Screenshot.png',
    tech: ['FastAPI', 'PostgreSQL + pgvector', 'Groq'],
    seeCode: 'https://github.com/devemit/support-agent-copilot',
    description: 'A support dashboard that retrieves company knowledge and drafts cited replies for human review.',
  },
  {
    title: 'SylvOps',
    status: 'Preview',
    gallery: [
      {
        src: '/projects/sylvops-desktop.png',
        alt: 'SylvOps native desktop interface showing repositories, checkouts, sessions, and an active Codex terminal',
        label: 'Desktop',
      },
      {
        src: '/projects/sylvops-tui.png',
        alt: 'SylvOps keyboard-first terminal interface showing a repository, checkout, and coding-agent session',
        label: 'TUI',
      },
    ],
    preserveImageAspect: true,
    tech: ['Rust', 'Iced', 'SQLite'],
    liveSite: 'https://devemit.github.io/sylvops-docs/',
    liveSiteLabel: 'Docs',
    seeCode: 'https://github.com/devemit/sylvops',
    description: 'A local-first tool for running and supervising AI coding agents across isolated Git worktrees.',
  },
  {
    title: 'LexAI',
    status: 'In development',
    gallery: [
      {
        src: '/projects/lexai-placeholder.png',
        alt: 'Illustration of a magnifying glass highlighting a passage in court documents',
        label: 'cover illustration',
      },
    ],
    tech: ['React', 'FastAPI', 'PostgreSQL + pgvector'],
    description: 'A multilingual legal research platform for European court decisions, with ranked passages and cited answers.',
  },
  {
    title: 'View ECG',
    imgUrl:
      'https://i.postimg.cc/xTNL6R8f/screencapture-viewecg-Doctor-Monitoring-b374668e-ee0f-4395-a019-ed0e94e577fb-2025-11-01-18-10-32.png',
    preserveImageAspect: true,
    tech: ['.NET', 'C#', 'Blazor'],
    liveSite: 'https://viewecg.com/',
    description: 'A cloud platform that helps clinicians monitor ECG recordings and review detected heartbeats and episodes.',
  },
]

export const otherProjects: Pick<ProjectProps, 'title' | 'description' | 'liveSite' | 'liveSiteLabel' | 'seeCode' | 'videoUrl'>[] = [
  {
    title: 'Aduvi',
    liveSite: 'https://aduvi.com/',
    description: 'A white-label CRM for managing leads, bookings, events, and client communication.',
  },
  {
    title: 'Plexusmenu QR Menus',
    videoUrl: 'https://www.image2url.com/r2/default/videos/1788981328901-40a3f357-e02c-430b-a2af-45445ddd1f59.mp4',
    liveSite: 'https://plexusmenus.com/',
    description: 'A platform for restaurants to publish and update digital menus that guests open with QR codes.',
  },
  {
    title: 'Union Protect',
    videoUrl: 'https://www.image2url.com/r2/default/videos/1788980029829-092e8144-344b-498b-8d6a-444bbbddf552.webm',
    liveSite: 'https://unionprotekt.com/',
    description: 'A bilingual website for a workplace safety and apparel branding company.',
  },
  {
    title: 'Reform Beach & Bar',
    videoUrl: 'https://www.image2url.com/r2/default/videos/1788980550814-05fc1ea2-47af-4e03-bac6-590917ec3a10.webm',
    liveSite: 'https://reformbeachbar.vercel.app/',
    seeCode: 'https://github.com/devemit/reform-menu',
    description: 'A React menu for restaurant guests to browse from a QR code.',
  },
  {
    title: 'Easy Travel',
    liveSite: 'https://travelsmart-devemits-projects.vercel.app/',
    seeCode: 'https://github.com/devemit/smart-travel',
    description: 'A trip planner with destination guides, weather, and AI-assisted itineraries.',
  },
  {
    title: 'Dependency Checker',
    liveSite: 'https://www.npmjs.com/package/cli-depsnap',
    liveSiteLabel: 'npm',
    seeCode: 'https://github.com/devemit/npm-dependency-checker',
    description: 'A CLI that checks npm packages for outdated dependencies and recommends updates.',
  },
  {
    title: 'Plexusmenu Marketing Site',
    liveSite: 'https://plexusmenu.vercel.app/',
    seeCode: 'https://github.com/devemit/plexusmenu',
    description: 'A marketing site for custom QR menu designs for restaurants, bars, and hotels.',
  },
]

export const experiences = [
  {
    workplace: 'Innovation Dooel',
    position: 'Software Developer',
    time: '24 - present',
    description:
      'Working on an innovative AI-powered healthcare platform that connects doctors and patients through a cloud-based ECG monitoring system. Contributing to building and enhancing the platform that seamlessly integrates with measurements from mobile devices and enables comprehensive data analysis. The system features advanced beat detection and classification algorithms, real-time device data synchronization, and intuitive clinician dashboards designed to deliver clearer diagnostics and improve patient care outcomes.',
    href: 'https://innovation.mk/',
  },
  {
    workplace: 'Technoperia',
    position: 'Frontend Developer',
    time: "24 - '25",
    description:
      'Contributed to Aduvi, an enterprise platform used by 2000+ clients, with a focus on responsive UI, multi-view management, and real-time data synchronization across the frontend.',
    href: 'https://technoperia.com/',
  },
]
