window.DLA_COURSES_DATA = window.DLA_COURSES_DATA || {};

(function () {
  const parts = [
    { id:1, code:'PART 01', range:'LESSONS 01–06', title:'Fundamentals of Security Profession', description:'Professional identity, duties, conduct, communication and security awareness.', lessons:[
      ['Introduction to the Security Profession','Purpose, scope and value of private security in Indian workplaces'],
      ['Roles, Duties and Responsibilities of a Security Guard','Accountability, duty boundaries and service expectations'],
      ['Professional Appearance, Grooming and Personal Hygiene','Uniform standards, fitness for duty and professional presentation'],
      ['Professional Behaviour, Discipline and Work Ethics','Integrity, punctuality, confidentiality and impartial conduct'],
      ['Communication Skills and Workplace Etiquette','Clear verbal communication, listening and respectful interaction'],
      ['Basic Security Principles and Security Awareness','Prevention, deterrence, observation, reporting and risk awareness']
    ]},
    { id:2, code:'PART 02', range:'LESSONS 07–12', title:'Security Operations and Access Control', description:'Gate operations, visitor and vendor checks, vehicles, materials and screening.', lessons:[
      ['Gate Security and Entry-Exit Management','Controlled entry, exit lanes, authorization and gate discipline'],
      ['Visitor Management and Pass Systems','Identity checks, host confirmation, visitor logs and temporary passes'],
      ['Employee, Contractor and Vendor Verification','Credential checks, work authorization and escalation of discrepancies'],
      ['Vehicle Entry, Exit and Parking Management','Vehicle records, parking control, traffic flow and safe checks'],
      ['Material Inward and Outward Movement Control','Gate passes, approvals, quantity checks and property movement records'],
      ['Personal Search, Baggage Checking and Screening Procedures','Lawful, respectful, consent-aware screening and prohibited-item escalation']
    ]},
    { id:3, code:'PART 03', range:'LESSONS 13–18', title:'Patrolling, Observation and Physical Security', description:'Patrol planning, perimeter checks, observation, risk recognition, keys and night duty.', lessons:[
      ['Security Patrolling – Principles and Methods','Route planning, patrol timing, checkpoints and patrol records'],
      ['Perimeter Security and Boundary Protection','Fence lines, gates, lighting, blind spots and defect reporting'],
      ['Observation Skills and Suspicious Activity Detection','Baseline awareness, objective observation and safe escalation'],
      ['Identification of Security Risks and Vulnerabilities','Threat, vulnerability, likelihood, impact and practical controls'],
      ['Key Control, Locking Systems and Asset Protection','Key registers, restricted keys, locks and custody procedures'],
      ['Night Duty Operations and Low-Light Security Procedures','Visibility, fatigue management, patrol safety and communications']
    ]},
    { id:4, code:'PART 04', range:'LESSONS 19–24', title:'Safety, Emergency and Incident Management', description:'Emergency response, fire, first aid, crowds, conflict and evacuation.', lessons:[
      ['Emergency Response and Incident Management','Initial actions, scene safety, escalation and incident coordination'],
      ['Fire Safety Awareness and Basic Fire Response','Alarm raising, evacuation, extinguisher awareness and fire-team support'],
      ['Basic First Aid and Medical Emergency Response','Scene safety, emergency calls, basic support and handover to responders'],
      ['Crowd Management and Public Safety','Crowd observation, safe movement, queue control and escalation'],
      ['Handling Conflicts, Aggressive Persons and Difficult Situations','De-escalation, distance, communication and requesting assistance'],
      ['Evacuation Procedures and Emergency Coordination','Routes, assembly points, headcounts and responder coordination']
    ]},
    { id:5, code:'PART 05', range:'LESSONS 25–30', title:'Legal Awareness, Documentation and Reporting', description:'Legal boundaries, rights, incident response, logs, reports and police coordination.', lessons:[
      ['Legal Awareness for Security Guards in India','General legal awareness, lawful conduct and site-specific instructions'],
      ['Rights, Responsibilities and Limitations of Security Personnel','Authority limits, dignity, privacy and escalation to police or management'],
      ['Handling Theft, Trespassing and Unauthorized Access','Personal safety, observation, preservation and prompt reporting'],
      ['Incident Reporting and Occurrence Book Management','Chronology, factual entries, corrections and record integrity'],
      ['Writing Security Reports and Maintaining Official Records','Clear report structure, objective language and secure records'],
      ['Evidence Preservation and Police Coordination','Scene preservation, continuity notes and cooperation with investigating officers']
    ]},
    { id:6, code:'PART 06', range:'LESSONS 31–36', title:'Professional Development and Practical Security Skills', description:'Shift handover, radio procedure, service, technology, wellbeing and assessment.', lessons:[
      ['Shift Handover and Takeover Procedures','Briefings, pending issues, equipment and documented transfer of responsibility'],
      ['Radio Communication and Walkie-Talkie Operations','Radio discipline, call signs, concise messages and emergency traffic'],
      ['Customer Service and Public Interaction','Helpful conduct, boundaries, complaints and professional representation'],
      ['Basic Security Technology and Electronic Security Systems','CCTV, alarms, access systems and limitations of electronic tools'],
      ['Personal Safety, Health, Fitness and Stress Management','Fatigue, hydration, ergonomics, stress awareness and seeking help'],
      ['Professional Development, Career Growth and Final Practical Assessment','Skills records, feedback, scenario assessment and continuing learning']
    ]}
  ];

  const lessonOne = {
    summary: 'This lesson explains the purpose of the private security profession, the role security personnel play in protecting people and property, and the professional standards expected at Indian workplaces.',
    sections: [
      { heading:'1. Learning Objectives', paragraphs:[
        'By the end of this lesson, the trainee should be able to explain the purpose of a security service; distinguish prevention, observation, access control and reporting; identify the limits of a security guard’s authority; and describe the conduct expected while serving at a workplace.',
        'The trainee should also understand that security is a people-facing responsibility. A guard must remain alert, courteous, impartial and calm while following the employer’s lawful instructions and the site’s approved procedures.'
      ]},
      { heading:'2. Understanding the Security Profession', paragraphs:[
        'Security work is a preventive and service-oriented profession. Its purpose is to reduce the likelihood and impact of harm to people, property, information and operations. Security personnel help create a safe and orderly environment by controlling authorized access, observing conditions, identifying hazards, responding to alarms and reporting unusual events.',
        'In India, private security personnel may work in residential societies, hospitals, offices, factories, warehouses, educational institutions, hotels, retail premises, transport facilities and public-facing establishments. Each site has different risks. A hospital may require patient privacy and emergency access; a factory may require strict material movement controls; a housing society may require visitor verification and traffic management.',
        'A security guard is not a police officer. The guard’s authority comes from applicable law, the employer’s lawful instructions and the site’s approved procedures. A guard must not punish, threaten, unlawfully detain, discriminate against or use force against a person. When a situation exceeds the guard’s role or training, the correct action is to keep people safe, inform the supervisor and contact emergency services or police when appropriate.'
      ]},
      { heading:'3. Core Functions of a Security Guard', paragraphs:[
        'Prevention: follow access procedures, check that doors and gates are secured as assigned, apply visitor and vehicle rules consistently, and report unsafe conditions before they become incidents.',
        'Observation: remain attentive to people, activities and changes in the environment. Notice facts such as an unattended package, a damaged lock, an alarm, smoke, an injured person or an attempt to enter a restricted area. Do not jump to conclusions based on appearance, language, clothing, caste, religion, gender or other personal characteristics.',
        'Access control: verify authorization using the site’s approved process. If a pass, identity document or approval is missing or unclear, politely pause entry and contact the authorized person. Never invent an approval or allow pressure from a visitor to override the procedure.',
        'Response and reporting: raise an alarm, call the designated responder, guide people away from immediate danger when safe, preserve relevant information and make a timely factual report. A guard should not investigate beyond their training or disturb a scene unnecessarily.',
        'Service: provide directions and assistance respectfully while protecting confidentiality. Treat residents, patients, employees, contractors, visitors and delivery personnel fairly and consistently.'
      ]},
      { heading:'4. Practical Examples from Indian Security Operations', paragraphs:[
        'Residential society: a delivery worker arrives for a flat. The guard records the required details, follows the society’s visitor approval process and directs the worker to the permitted location. The guard does not disclose a resident’s phone number or flat details to an unrelated visitor.',
        'Hospital: a visitor asks to enter a restricted clinical area. The guard explains the access rule calmly and contacts the ward or authorized staff for confirmation. Emergency routes are kept clear, and patient information is not discussed with other visitors.',
        'Industrial premises: a vehicle carrying material arrives at the gate. The guard checks the approved gate pass and follows the inward-material procedure. If the documents do not match, the vehicle is held at the designated safe waiting point while the supervisor verifies the discrepancy.',
        'Office building: an individual says they have an urgent meeting but has no appointment confirmation. The guard does not argue or make an exception independently; the host or authorized reception contact is asked to confirm access.'
      ]},
      { heading:'5. Standard Operating Procedure (SOP): Starting a Security Duty', paragraphs:[
        '1. Report at the scheduled time in the prescribed uniform and fit condition. Do not report for duty under the influence of alcohol or intoxicating substances.',
        '2. Receive a briefing from the outgoing guard or supervisor. Ask about incidents, alerts, visitors expected, restricted areas, equipment faults and pending instructions.',
        '3. Check assigned equipment such as the register, radio, torch, access device, keys or safety equipment. Report missing or defective items immediately.',
        '4. Read the current site instructions and confirm your post, patrol route, emergency contacts and escalation chain.',
        '5. Remain at the assigned post unless properly relieved or directed by an authorized supervisor. Record important events at the time they occur.',
        '6. At handover, communicate pending matters clearly and transfer keys, devices and records according to the site procedure.'
      ]},
      { heading:'6. Do’s and Don’ts', paragraphs:[
        'DO: be punctual; wear the approved uniform; carry required identification; remain alert; speak politely; apply rules consistently; protect confidential information; report hazards and incidents promptly; and ask a supervisor when an instruction is unclear.',
        'DON’T: sleep on duty; abandon the post; accept gifts or money for unauthorized access; share passwords or private information; make discriminatory decisions; threaten or insult people; conduct unauthorized searches; fabricate register entries; or post workplace incidents and images on social media.'
      ]},
      { heading:'7. Case Study: Pressure to Bypass Visitor Approval', paragraphs:[
        'Scenario: At a residential gate, a visitor claims to be a close relative of a resident and insists that the guard must allow entry immediately. The visitor becomes impatient and says that the resident will complain.',
        'Correct response: The guard remains calm, explains the standard approval process, records only the information required by the site procedure and contacts the resident or authorized desk. Entry is allowed only after the required confirmation. If the visitor becomes threatening, the guard maintains a safe distance and calls the supervisor or appropriate assistance.',
        'Learning point: Professionalism means following a consistent process without being intimidated or becoming confrontational. The guard should record the facts, not personal opinions.'
      ]},
      { heading:'8. Important Questions and Answers', paragraphs:[
        'Q1. What is the main purpose of a security guard? A. To help prevent harm, observe risks, control authorized access, support safety and report incidents within the limits of the role.',
        'Q2. Is a security guard a police officer? A. No. A security guard must not claim police powers and must refer matters requiring police authority to the police.',
        'Q3. What should a guard do when approval for entry is unclear? A. Pause the entry process politely and contact the authorized person or supervisor.',
        'Q4. Why are factual records important? A. They preserve an accurate timeline and help supervisors and relevant authorities understand what happened.'
      ]},
      { heading:'9. MCQ Quiz with Answers', paragraphs:[
        '1. The primary purpose of security work is: (A) Punish visitors (B) Prevent and report risks (C) Replace the police (D) Collect personal information. Answer: B.',
        '2. If visitor approval is unclear, the guard should: (A) Allow entry (B) Argue (C) Contact the authorized person (D) Take the visitor’s phone. Answer: C.',
        '3. Which is a professional record entry? (A) “Suspicious fellow came” (B) “Bad person was here” (C) “At 14:20, a visitor without confirmed approval was referred to the reception desk” (D) “I think he was a thief”. Answer: C.',
        '4. A guard should share patient or resident information with: (A) Anyone who asks (B) Friends (C) Only persons authorized under the site procedure and applicable rules (D) Social media. Answer: C.',
        '5. When a situation exceeds the guard’s training, the guard should: (A) Use force immediately (B) Keep safe, escalate and seek appropriate assistance (C) Ignore it (D) Investigate alone. Answer: B.'
      ]},
      { heading:'10. Final Knowledge Check', paragraphs:[
        'Explain in your own words the difference between prevention, observation, access control and reporting. Give one example of each from a residential society, hospital or industrial workplace.',
        'Describe the steps you would take if a visitor pressures you to bypass an approval procedure. Identify which actions are within a guard’s role and when you would call a supervisor or emergency service.'
      ]}
    ],
    takeaways:[
      'Security is preventive, observant, service-oriented and based on consistent procedures.',
      'A security guard is not a police officer and must understand the limits of the role.',
      'Respect, impartiality, confidentiality and accurate reporting are essential professional standards.',
      'When unsure or when a situation exceeds training, pause safely and escalate.'
    ],
    checklist:[
      'I can explain the main purpose of private security work.',
      'I can name the core functions: prevention, observation, access control, response, reporting and service.',
      'I understand that I must not claim police powers or act outside my authority.',
      'I know whom to contact when access approval or an instruction is unclear.',
      'I can describe a factual, time-based incident entry.'
    ]
  };

  const chapters = [];
  parts.forEach((part) => part.lessons.forEach((lesson, index) => {
    const num = (part.id - 1) * 6 + index + 1;
    const ch = {
      num, id:'lesson-' + String(num).padStart(2,'0'),
      partId:part.id, partCode:part.code, partTitle:part.title,
      title:lesson[0], minutes:num === 1 ? 18 : 12, focus:lesson[1],
      summary:num === 1 ? lessonOne.summary : 'This lesson covers ' + lesson[1].toLowerCase() + ' in practical Indian security operations. Detailed training content is being prepared in the approved lesson format.',
      sections:num === 1 ? lessonOne.sections : [
        {heading:'Learning Objectives',paragraphs:['Understand the purpose, responsibilities and safe working practices related to ' + lesson[0] + '.','Apply the site-approved procedure, communicate clearly and recognize when a matter must be escalated to a supervisor or emergency responder.']},
        {heading:'Core Training Content',paragraphs:['The key operational focus is ' + lesson[1] + '. Follow the written site instructions and apply the same standard consistently to all persons. Verify facts before taking action, protect privacy and avoid assumptions.','Maintain personal safety and the safety of others. Do not take risks beyond your training, do not use unauthorized force and do not leave an assigned post without relief or authorization. Record relevant events promptly and accurately.']},
        {heading:'Practical Application in India',paragraphs:['At a residential, hospital, office or industrial site, use the approved register, pass, communication channel and escalation chain relevant to the post. If information is missing or contradictory, pause the process safely and contact the authorized supervisor.']},
        {heading:'SOP, Do’s and Don’ts',paragraphs:['SOP: receive instructions; check the assigned equipment; follow the site procedure; communicate exceptions to the supervisor; document actions and hand over pending matters.','Do: remain calm, respectful, alert and factual. Don’t: improvise authority, discriminate, disclose confidential information, falsify records or act beyond your training.']},
        {heading:'Knowledge Check',paragraphs:['Explain the main risks connected with ' + lesson[1] + '. State the correct first action, who must be informed and what information should be recorded.']}
      ],
      takeaways:num === 1 ? lessonOne.takeaways : ['Follow the approved site procedure for ' + lesson[1] + '.','Protect people, property, privacy and your own safety.','Escalate exceptions promptly and keep factual records.'],
      checklist:num === 1 ? lessonOne.checklist : ['I can explain the purpose of this lesson.','I know the site procedure and escalation contact.','I can identify unsafe or unauthorized actions.','I can record and hand over relevant information.']
    };
    chapters.push(ch);
  }));

  window.DLA_COURSES_DATA['security-guard-training'] = {
    id:'security-guard-training', title:'Professional Security Guard Training',
    subtitle:'Professional Field Training Programme', language:'English',
    category:'security', status:'available', badge:'Available Now',
    totalParts:6,totalChapters:36,totalAppendices:0,estimatedHours:'8 hrs',
    description:'A structured practical programme covering professional conduct, access control, patrolling, emergencies, legal awareness, reporting and career development.',
    overviewEnglish:'36 lessons in six parts. Lesson content is being expanded in a consistent training format, beginning with the complete foundational lesson.',
    parts:parts.map(p=>({id:p.id,code:p.code,range:p.range,title:p.title,description:p.description,chapters:p.lessons.map((l,i)=>({num:(p.id-1)*6+i+1,title:l[0],minutes:(p.id===1&&i===0)?18:12}))})),
    chapters,appendices:[]
  };
})();