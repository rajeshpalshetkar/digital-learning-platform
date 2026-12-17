window.DLA_CATALOG = {
  categories: [
    { id: 'all', label: { en: 'All Topics', hi: 'सभी विषय', mr: 'सर्व विषय' } },
    { id: 'journalism', label: { en: 'Journalism & SEO', hi: 'पत्रकारिता व SEO', mr: 'पत्रकारिता व SEO' } },
    { id: 'ai', label: { en: 'AI & Automation', hi: 'AI व ऑटोमेशन', mr: 'AI व ऑटोमेशन' } },
    { id: 'web', label: { en: 'Web Development', hi: 'वेब डेवलपमेंट', mr: 'वेब डेव्हलपमेंट' } },
    { id: 'marketing', label: { en: 'Digital Marketing', hi: 'डिजिटल मार्केटिंग', mr: 'डिजिटल मार्केटिंग' } },
    { id: 'security', label: { en: 'Security Training', hi: 'सुरक्षा प्रशिक्षण', mr: 'सुरक्षा प्रशिक्षण' } }
  ],
  courses: [
    {
      id: 'google-news-mastery',
      number: '01',
      title: 'Google News Mastery',
      subtitle: 'Marathi Practical Handbook',
      category: 'journalism',
      language: 'Marathi',
      status: 'available',
      featured: true,
      recommended: true,
      visualClass: 'visual-news',
      kicker: 'JOURNALISM · SEO',
      totalParts: 11,
      totalChapters: 90,
      estimatedHours: '10.5 hrs',
      description: 'A practical Marathi handbook on news publishing, technical SEO, Google News eligibility, Schema, Search Console, and Discover readiness.',
      marathiDescription: 'न्यूज वेबसाइटला Google News, Top Stories आणि Discover साठी तांत्रिकदृष्ट्या आणि संपादकीयदृष्ट्या तयार करण्याचे सविस्तर व्यावहारिक मार्गदर्शन.',
      directUrl: './courses/google-news-mastery/'
    },
    {
      id: 'ai-mastery',
      number: '02',
      title: 'AI Mastery',
      subtitle: 'Tools & Practical Automation',
      category: 'ai',
      language: 'English / Marathi',
      status: 'planned',
      featured: false,
      recommended: true,
      visualClass: 'visual-ai',
      kicker: 'TOOLS · AUTOMATION',
      totalParts: 6,
      totalChapters: 42,
      estimatedHours: '6 hrs',
      description: 'Understand practical AI tools, structured prompting, and turn ideas into reliable daily productivity workflows.',
      plannedModules: [
        'Foundations of Modern AI Assistants',
        'Structured Prompt Engineering for Writing & Research',
        'Document & Workflow Automation',
        'Editorial Fact-Checking with AI Safety Controls',
        'No-Code Productivity Integrations',
        'Capstone: Building Your Personal AI Assistant Flow'
      ]
    },
    {
      id: 'web-development',
      number: '03',
      title: 'Web Development',
      subtitle: 'HTML5, CSS3 & Modern Web Apps',
      category: 'web',
      language: 'English',
      status: 'planned',
      featured: false,
      recommended: true,
      visualClass: 'visual-web',
      kicker: 'CODE · CREATE',
      totalParts: 8,
      totalChapters: 56,
      estimatedHours: '9 hrs',
      description: 'Learn the foundations of building fast, accessible, responsive websites, PWAs, and modern web applications.',
      plannedModules: [
        'Semantic HTML5 & Accessibility Essentials',
        'Responsive CSS3, Grid & Mobile-First Design',
        'Modern JavaScript Fundamentals & DOM Architecture',
        'Progressive Web Apps & Offline Caching',
        'Performance Optimization & Core Web Vitals',
        'Static Deployment on GitHub Pages & Cloudflare'
      ]
    },
    {
      id: 'digital-marketing',
      number: '04',
      title: 'Digital Marketing',
      subtitle: 'SEO, Content & Brand Growth',
      category: 'marketing',
      language: 'English / Hindi',
      status: 'planned',
      featured: false,
      recommended: false,
      visualClass: 'visual-marketing',
      kicker: 'GROW · CONNECT',
      totalParts: 7,
      totalChapters: 48,
      estimatedHours: '7 hrs',
      description: 'Explore organic search strategy, content distribution, social media systems, and sustainable digital brand building.',
      plannedModules: [
        'Digital Brand Positioning & Audience Mapping',
        'Content Strategy & Editorial Calendars',
        'Search Engine Optimization Foundations',
        'Social Distribution & Community Trust',
        'Analytics, Attribution & Measurement'
      ]
    },
    {
      id: 'security-guard-training', number: '05',
      title: 'Professional Security Guard Training', subtitle: '36-Lesson Field Training Programme',
      category: 'security', language: 'English', status: 'available', featured: false, recommended: true,
      visualClass: 'visual-security', kicker: 'SECURITY · PROFESSIONAL',
      totalParts: 6, totalChapters: 36, estimatedHours: '8 hrs',
      description: 'Professional foundations, access control, patrolling, emergency response, legal awareness, documentation and practical skills.',
      directUrl: './#course/security-guard-training'
    },
    {
      id: 'security-supervisor-training', number: '06',
      title: 'Security Supervisor Training', subtitle: 'Leadership & Site Operations',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'LEADERSHIP · OPERATIONS',
      totalParts: 6, totalChapters: 36, estimatedHours: '8 hrs',
      description: 'Team leadership, deployment, inspections, client coordination, incident command and performance management.',
      plannedModules: ['Supervisor Role & Leadership','Manpower Deployment & Rostering','Site Inspections & Quality Control','Incident Command & Client Reporting','Training, Discipline & Team Development','Operational Review & Assessment']
    },
    {
      id: 'cctv-control-room', number: '07',
      title: 'CCTV & Control Room Operations', subtitle: 'Monitoring, Recording & Response',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'CCTV · CONTROL ROOM',
      totalParts: 4, totalChapters: 24, estimatedHours: '5 hrs',
      description: 'CCTV monitoring discipline, camera systems, control-room logs, alarm handling and evidence preservation.',
      plannedModules: ['CCTV System Fundamentals','Monitoring & Control Room Procedures','Alarm Handling & Incident Coordination','Recording, Privacy & Evidence Handling']
    },
    {
      id: 'fire-emergency-response', number: '08',
      title: 'Fire Safety & Emergency Response', subtitle: 'Preparedness & Safe Evacuation',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'FIRE · EMERGENCY',
      totalParts: 4, totalChapters: 24, estimatedHours: '5 hrs',
      description: 'Fire prevention, alarm response, evacuation, emergency coordination and practical safety readiness.',
      plannedModules: ['Fire Prevention & Risk Awareness','Fire Alarm & Initial Response','Evacuation & Emergency Coordination','Drills, Readiness & Incident Review']
    },
    {
      id: 'hospital-security', number: '09',
      title: 'Hospital Security Operations', subtitle: 'Healthcare Facility Security',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'HOSPITAL · SECURITY',
      totalParts: 4, totalChapters: 24, estimatedHours: '5 hrs',
      description: 'Patient and visitor access, emergency departments, sensitive areas, incident response and healthcare service etiquette.',
      plannedModules: ['Hospital Security Fundamentals','Patient, Visitor & Restricted-Area Control','Emergency Department & Critical Incident Support','Hospital Records, Coordination & Service']
    },
    {
      id: 'society-industrial-security', number: '10',
      title: 'Society & Industrial Security', subtitle: 'Residential & Industrial Site Operations',
      category: 'security', language: 'English', status: 'planned', featured: false, recommended: false,
      visualClass: 'visual-security', kicker: 'SOCIETY · INDUSTRIAL',
      totalParts: 4, totalChapters: 24, estimatedHours: '5 hrs',
      description: 'Residential community operations and industrial site controls, including visitor, vehicle, material and perimeter security.',
      plannedModules: ['Residential Society Security','Gate, Visitor & Community Operations','Industrial Site & Material Security','Integrated Site Risk & Emergency Practices']
    },
    {
      id: 'blogger-mastery',
      number: '06',
      title: 'Blogger Mastery',
      subtitle: 'Independent Publishing on Blogspot',
      category: 'journalism',
      language: 'Marathi / Hindi',
      status: 'planned',
      featured: false,
      recommended: false,
      visualClass: 'visual-books',
      kicker: 'PUBLISH · BLOGGING',
      totalParts: 6,
      totalChapters: 40,
      estimatedHours: '5.5 hrs',
      description: 'Build fast, SEO-ready blogs and regional portals using custom Blogger templates, clean structured data, and custom domains.',
      plannedModules: [
        'Custom Domain & HTTPS Setup for Blogger',
        'Clean Theme Customization & Core Web Vitals',
        'Labels, Permalinks & Search Description Optimization',
        'Search Console Indexing & Sitemap Management'
      ]
    }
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
