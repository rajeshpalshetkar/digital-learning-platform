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
  library: [],
  announcements: []
};
