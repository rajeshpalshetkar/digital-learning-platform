window.DLA_CATALOG = {
  categories: [
    { id: 'all', label: { en: 'All Topics', hi: 'सभी विषय', mr: 'सर्व विषय' } },
    { id: 'security', label: { en: 'Security Training', hi: 'सुरक्षा प्रशिक्षण', mr: 'सुरक्षा प्रशिक्षण' } }
  ],
  courses: [
    {
      id: 'security-guard-training', number: '01',
      title: 'Professional Security Guard Training', subtitle: '36-Lesson Field Training Programme',
      category: 'security', language: 'English', status: 'available', featured: false, recommended: true,
      visualClass: 'visual-security', kicker: 'SECURITY · PROFESSIONAL',
      totalParts: 6, totalChapters: 36, estimatedHours: '8 hrs',
      description: 'Professional foundations, access control, patrolling, emergency response, legal awareness, documentation and practical skills.',
      directUrl: './#course/security-guard-training'
    },
    {
      id: 'security-supervisor-training', number: '02',
      title: 'Security Supervisor Training', subtitle: 'Leadership & Site Operations',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'LEADERSHIP · OPERATIONS',
      totalParts: 6, totalChapters: 36, estimatedHours: '8 hrs',
      description: 'Team leadership, deployment, inspections, client coordination, incident command and performance management.',
      plannedModules: ['Supervisor Role & Leadership','Manpower Deployment & Rostering','Site Inspections & Quality Control','Incident Command & Client Reporting','Training, Discipline & Team Development','Operational Review & Assessment']
    },
    {
      id: 'cctv-control-room', number: '03',
      title: 'CCTV & Control Room Operations', subtitle: 'Monitoring, Recording & Response',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'CCTV · CONTROL ROOM',
      totalParts: 4, totalChapters: 24, estimatedHours: '5 hrs',
      description: 'CCTV monitoring discipline, camera systems, control-room logs, alarm handling and evidence preservation.',
      plannedModules: ['CCTV System Fundamentals','Monitoring & Control Room Procedures','Alarm Handling & Incident Coordination','Recording, Privacy & Evidence Handling']
    },
    {
      id: 'fire-emergency-response', number: '04',
      title: 'Fire Safety & Emergency Response', subtitle: 'Preparedness & Safe Evacuation',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'FIRE · EMERGENCY',
      totalParts: 4, totalChapters: 24, estimatedHours: '5 hrs',
      description: 'Fire prevention, alarm response, evacuation, emergency coordination and practical safety readiness.',
      plannedModules: ['Fire Prevention & Risk Awareness','Fire Alarm & Initial Response','Evacuation & Emergency Coordination','Drills, Readiness & Incident Review']
    },
    {
      id: 'hospital-security', number: '05',
      title: 'Hospital Security Operations', subtitle: 'Healthcare Facility Security',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'HOSPITAL · SECURITY',
      totalParts: 4, totalChapters: 24, estimatedHours: '5 hrs',
      description: 'Patient and visitor access, emergency departments, sensitive areas, incident response and healthcare service etiquette.',
      plannedModules: ['Hospital Security Fundamentals','Patient, Visitor & Restricted-Area Control','Emergency Department & Critical Incident Support','Hospital Records, Coordination & Service']
    },
    {
      id: 'society-industrial-security', number: '06',
      title: 'Society & Industrial Security', subtitle: 'Residential & Industrial Site Operations',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'SOCIETY · INDUSTRIAL',
      totalParts: 4, totalChapters: 24, estimatedHours: '5 hrs',
      description: 'Residential community operations and industrial site controls, including visitor, vehicle, material and perimeter security.',
      plannedModules: ['Residential Society Security','Gate, Visitor & Community Operations','Industrial Site & Material Security','Integrated Site Risk & Emergency Practices']
    },
  ],
  library: [
    {
      id: 'lib-gnews-handbook',
      type: 'ebook',
      typeLabel: 'E-Book',
      access: 'free',
      title: 'Google News Readiness Field Guide',
      subtitle: 'Quick-start editorial & technical blueprint for Marathi newsrooms',
      language: 'Marathi · English',
      meta: '38 pages · Read in-app',
      description: 'A focused e-book summarizing the core editorial policies, masthead transparency pages, and technical signals required for Google News and Top Stories.',
      content: [
        {
          heading: '1. Editorial Transparency Foundations',
          body: 'Before submitting or optimizing for Google News, ensure every news portal displays clear About Us, Editorial Team, Contact Address, Corrections Policy, and Ownership information. Readers and search engines evaluate accountability first.'
        },
        {
          heading: '2. Technical Signals That Matter',
          body: 'Maintain clean HTTPS delivery, a valid News Sitemap covering the last 48 hours of breaking coverage, accurate NewsArticle JSON-LD timestamps (+05:30 IST), and at least 1200px wide featured images with max-image-preview:large enabled.'
        },
        {
          heading: '3. Sustainable Newsroom Rhythm',
          body: 'Prioritize original reporting over copied headlines. Verify facts with primary sources and clearly separate opinion, sponsored notices, and factual news reports.'
        }
      ]
    },
    {
      id: 'lib-schema-pdf',
      type: 'pdf',
      typeLabel: 'PDF Resource',
      access: 'free',
      title: 'NewsArticle & Organization Schema Reference Sheet',
      subtitle: 'Printable technical reference with required JSON-LD properties',
      language: 'English',
      meta: '12 pages · Technical Reference',
      description: 'Complete field-by-field breakdown of NewsArticle, NewsMediaOrganization, Person (Author), and LiveBlogPosting structured data.',
      content: [
        {
          heading: 'Essential NewsArticle Fields',
          body: 'Include @context ("https://schema.org"), @type ("NewsArticle"), mainEntityOfPage, headline (matching H1), datePublished, dateModified, author (array of Person objects with url), publisher (NewsMediaOrganization with logo ImageObject), and high-resolution image URLs.'
        },
        {
          heading: 'Validation Routine',
          body: 'Always validate staging and production URLs using Google Rich Results Test and Schema Markup Validator after any theme or SEO plugin update.'
        }
      ]
    },
    {
      id: 'lib-audio-discover',
      type: 'audio',
      typeLabel: 'Audio Lesson',
      access: 'free',
      title: 'Audio Briefing: Winning Google Discover Without Clickbait',
      subtitle: 'Narrated lesson on high-trust headlines & 1200px imagery',
      language: 'English · Marathi Notes',
      meta: '6 min audio · Interactive Player',
      description: 'Listen to a practical audio briefing covering how Google Discover evaluates reader engagement, visual clarity, and honest headline writing.',
      audioText: 'Welcome to Digital Learning Academy by Prasiddh Bharat. In this audio briefing, we examine how to succeed in Google Discover without relying on misleading clickbait. First, focus on strong visual storytelling with clean, high-resolution images at least 1200 pixels wide and configure the max-image-preview large meta tag. Second, write clear, curiosity-respecting headlines that deliver immediately on what they promise in the opening paragraph. Third, build topical authority by publishing consistent, original reporting across clearly structured categories. When readers stay on your article and trust your masthead, Discover traffic becomes far more stable over time.'
    },
    {
      id: 'lib-audio-seo',
      type: 'audio',
      typeLabel: 'Audio Lesson',
      access: 'free',
      title: 'Audio Guide: 10-Point Pre-Publish Newsroom Checklist',
      subtitle: 'Quick pre-flight verification before hitting Publish',
      language: 'English',
      meta: '5 min audio · Interactive Player',
      description: 'A spoken walkthrough of the 10-point editorial and SEO verification routine every reporter and desk editor should complete before publishing.',
      audioText: 'Before publishing any news story, run through this quick ten-point check. One: verify facts, names, and locations against a primary source. Two: craft an accurate headline without exaggeration. Three: include the five Ws in the first paragraph. Four: attach a clean 16 by 9 image at least 1200 pixels wide with descriptive alt text. Five: assign the primary category and avoid duplicate tags. Six: confirm the author byline links to a real journalist profile. Seven: check internal links to related explainers. Eight: confirm accurate IST timestamps. Nine: verify mobile readability. Ten: inspect the live URL in Search Console for critical breaking stories.'
    },
    {
      id: 'lib-audit-kit',
      type: 'material',
      typeLabel: 'Learning Material',
      access: 'free',
      title: '50-Point News Website Technical Audit Workbook',
      subtitle: 'Step-by-step self-audit template for publishers',
      language: 'Marathi · English',
      meta: 'Interactive Checklist · Offline Ready',
      description: 'Covers crawling, robots.txt, canonicals, Core Web Vitals, WordPress caching, and editorial policy compliance.',
      content: [
        {
          heading: 'Crawl & Indexing Audit',
          body: 'Verify robots.txt permits CSS/JS assets, confirm XML and News sitemaps return HTTP 200 without errors, and inspect Search Console Page Indexing reports weekly for soft 404s or duplicate canonicals.'
        },
        {
          heading: 'Speed & Mobile UX Audit',
          body: 'Measure Largest Contentful Paint (under 2.5s), Interaction to Next Paint (under 200ms), and Cumulative Layout Shift (under 0.1) on mobile 4G throttling.'
        }
      ]
    },
    {
      id: 'lib-pro-newsroom-pack',
      type: 'ebook',
      typeLabel: 'E-Book & Templates',
      access: 'premium',
      title: 'Complete Marathi Newsroom SOP & Monetization Compendium',
      subtitle: 'Full editorial handbook, policy drafts & workflow templates',
      language: 'Marathi',
      meta: '140+ pages · Upcoming Full Edition',
      description: 'Extended publisher edition containing customizable editorial policy templates, desk workflow charts, and advanced newsroom automation blueprints.',
      content: [
        {
          heading: 'Edition Preview',
          body: 'This upcoming full edition expands the 90-chapter Google News Mastery course with downloadable newsroom policy templates, reporter onboarding SOPs, and multi-desk editorial checklists. Bookmark this item to find it quickly when released.'
        }
      ]
    },
    {
      id: 'lib-pro-ai-workflows',
      type: 'material',
      typeLabel: 'Prompt Pack',
      access: 'premium',
      title: 'Journalist AI Verification & Headline Workbench',
      subtitle: 'Curated editorial prompt patterns for bilingual desks',
      language: 'English · Marathi · Hindi',
      meta: '45 Workflows · Upcoming Full Edition',
      description: 'Structured, human-in-the-loop prompt blueprints for summarizing press releases, checking factual consistency, and drafting clean metadata.',
      content: [
        {
          heading: 'Included in Upcoming Release',
          body: 'Includes bilingual summarization templates, strict no-hallucination verification prompts, and structured JSON-LD validation helpers designed specifically for regional newsrooms.'
        }
      ]
    }
  ],
  announcements: [
    {
      id: 'ann-1',
      date: 'December 2026',
      title: 'Google News Mastery (90 Chapters) Now Interactive',
      body: 'Read all 11 parts, 90 Marathi chapters, and 4 technical appendices directly inside the distraction-free mobile reader with offline support.'
    },
    {
      id: 'ann-2',
      date: 'Platform Update',
      title: 'Android App-Like PWA & Offline Reading Ready',
      body: 'Install Digital Learning Academy on Android Chrome to launch in standalone mode, track chapter progress, and access cached lessons offline.'
    }
  ]
};
