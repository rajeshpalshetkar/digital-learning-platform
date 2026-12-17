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


  const developedLessons = {
    2: {
      summary:'This lesson defines the daily responsibilities of a security guard, explains accountability at a post and clarifies how duties must be performed within approved authority.',
      sections:[
        {heading:'1. Learning Objectives',paragraphs:['Identify routine, preventive, service and emergency duties.','Explain accountability to the supervisor and the site instructions.','Distinguish assigned duties from actions that require supervisor, management or police authority.']},
        {heading:'2. Core Duties and Responsibilities',paragraphs:['A guard’s duties begin with reporting fit for duty, receiving a briefing and checking the assigned post. During the shift, the guard observes the area, follows access-control rules, protects keys and equipment, guides visitors, monitors assigned systems and records relevant events.','Duties vary by site. At a housing society they may include visitor approval, delivery coordination and vehicle movement. At a hospital they may include restricted-area access, ambulance-route protection and sensitive communication. At an industrial site they may include gate passes, material movement and perimeter checks. Always follow the written post orders.','Accountability means being able to explain what was observed, what action was taken, whom you informed and when. It does not mean accepting blame for matters outside your control or concealing a mistake. Report errors promptly and honestly.']},
        {heading:'3. Responsibility Boundaries',paragraphs:['A guard may enforce reasonable site procedures and report violations, but must not invent rules, impose punishment, threaten people or claim powers that belong to public authorities. Searches, detention, use of force and handling of personal data must never be improvised; follow applicable law, employer policy and specific training, and escalate uncertainty.','If a person refuses a lawful site procedure, remain calm, explain the requirement and contact the supervisor or authorized host. Do not turn a disagreement into a physical confrontation.']},
        {heading:'4. Practical Examples from Indian Sites',paragraphs:['Society gate: verify a visitor through the approved resident-confirmation process, issue the correct pass and record entry and exit as required.','Hospital: keep emergency access clear, direct visitors to reception and avoid discussing patient details.','Factory: compare the material gate pass with the actual movement as instructed; refer any mismatch to the authorized officer rather than changing the record yourself.']},
        {heading:'5. SOP: Performing an Assigned Post',paragraphs:['Read the post orders and confirm the exact post boundary, duty timings and relief arrangement. Check the register, radio, access device, keys and other issued equipment.','Stay attentive and visible. Apply the same procedure to everyone. Record times and facts as they occur. Report equipment defects, safety hazards and unusual events to the designated supervisor.','Do not leave the post until properly relieved or authorized. At handover, brief the next guard on pending approvals, incidents, equipment faults and instructions.']},
        {heading:'6. Do’s and Don’ts',paragraphs:['DO: understand your post orders; ask when instructions conflict; protect issued property; maintain confidentiality; and report mistakes quickly.','DON’T: abandon the post, delegate duties to unauthorized persons, alter official records, accept money for favours, share access credentials or exceed your training.']},
        {heading:'7. Case Study: Unrecorded Material Movement',paragraphs:['A contractor asks the gate guard to allow a small item to leave the premises, saying that the manager has already approved it. No gate pass is available.','The guard politely explains that the required authorization must be verified, contacts the designated manager or supervisor and records the delay or discrepancy according to site procedure. The guard does not seize the item, threaten the contractor or create a pass.','Learning point: the guard is responsible for following the control process and escalating exceptions, not inventing approvals.']},
        {heading:'8. Questions, MCQ and Knowledge Check',paragraphs:['Q: Who defines the guard’s routine duties? A: Applicable law, the employer’s lawful instructions, the contract and the site’s approved post orders.','Q: What if two instructions conflict? A: Pause the affected action safely and seek clarification from the authorized supervisor.','MCQ: A visitor demands an exception. (A) Ignore procedure (B) Take money (C) Explain the process and escalate (D) Argue. Answer: C.','MCQ: A guard notices an equipment fault. (A) Hide it (B) Report and record it (C) Leave the post (D) Blame the next shift. Answer: B.','Knowledge check: Describe your five main duties at your current post and identify two actions that must be referred to a supervisor.']}
      ],
      takeaways:['Follow the site’s written post orders and lawful instructions.','Be accountable for observations, actions, records and handover.','Escalate exceptions; never invent authority or approvals.'],
      checklist:['I know my assigned post and its boundaries.','I can explain my routine duties and emergency escalation chain.','I know which actions are outside my authority.','I can record and hand over an unresolved issue accurately.']
    },
    3: {
      summary:'This lesson covers uniform, grooming, hygiene and fitness-for-duty practices that support safety, trust and professional presentation.',
      sections:[
        {heading:'1. Learning Objectives',paragraphs:['Identify the required uniform and personal presentation standards.','Apply basic personal hygiene and safe footwear practices.','Recognize when illness, fatigue or impairment makes a person unfit for duty and must be reported.']},
        {heading:'2. Uniform and Identification',paragraphs:['Wear only the uniform and identification approved for the assignment. Clothing should be clean, properly fitted, serviceable and suitable for the weather and work environment. Keep name badge and company identification visible where required.','Do not add unauthorized badges, political or offensive messages, imitation police insignia or accessories that could misrepresent your authority. Replace damaged or missing uniform items through the supervisor.','Footwear must be safe for the post: secure, comfortable and suitable for standing, walking and stairs. Follow site-specific PPE requirements in industrial, construction or other hazard areas.']},
        {heading:'3. Grooming and Hygiene',paragraphs:['Maintain clean hands, nails, hair and uniform. Use appropriate personal hygiene practices and keep personal items stored safely. A neat appearance helps visitors identify the guard and supports confidence in the service.','Use hand hygiene especially before and after contact with shared equipment, after using washrooms and when directed by workplace infection-control procedures. In hospitals, follow the facility’s hand-hygiene and protective-equipment instructions.','Avoid strong fragrances where they may affect patients, visitors or colleagues. Keep food, tobacco products and personal clutter away from the duty post.']},
        {heading:'4. Fitness for Duty',paragraphs:['A guard must be sufficiently alert and physically able to perform the assigned tasks safely. Lack of sleep, illness, dehydration, injury or medication side effects may affect attention and reaction. Inform the supervisor if you cannot safely perform the duty; do not conceal impairment.','Never report for duty under the influence of alcohol or intoxicating substances. Follow the employer’s fitness-for-duty and medical reporting procedures.']},
        {heading:'5. Practical Examples',paragraphs:['At a hospital, clean uniform, hand hygiene and correct protective equipment help reduce contamination risks and make security staff identifiable.','At an industrial gate, safety shoes, helmet or reflective vest may be mandatory in designated zones. A neat uniform does not replace required PPE.','During a long standing shift, use permitted breaks, hydration and safe posture practices as directed by the supervisor.']},
        {heading:'6. SOP: Pre-Duty Personal Check',paragraphs:['Before leaving for duty, check uniform cleanliness, buttons, footwear, identification and required PPE. Keep nails and hair tidy and carry only authorized personal items.','On arrival, report any injury, illness, missing uniform item or equipment issue that could affect safe performance. Replace defective PPE before entering a controlled hazard area.','At the end of duty, return issued uniform items or equipment as required and report damage or loss.']},
        {heading:'7. Do’s, Don’ts and Case Study',paragraphs:['DO: keep a clean uniform, wear identification, use required PPE and report fitness concerns honestly. DON’T: wear unauthorized insignia, share uniform items without approval, ignore PPE rules or conceal impairment.','Case: A guard arrives with damaged safety shoes for a factory post. The correct action is to inform the supervisor and obtain suitable approved footwear before entering the operational area. Do not enter a hazardous zone merely to avoid being marked late.']},
        {heading:'8. Questions, MCQ and Knowledge Check',paragraphs:['Q: Does a neat uniform replace PPE? A: No. Required PPE must be worn in designated areas.','Q: What should you do if illness affects safe duty? A: Inform the supervisor and follow the fitness-for-duty process.','MCQ: The correct identification practice is (A) hide the badge (B) wear approved visible ID (C) use police insignia (D) lend it to a visitor. Answer: B.','MCQ: Damaged mandatory PPE should be (A) ignored (B) repaired with tape without approval (C) reported and replaced through the approved process (D) hidden. Answer: C.','Knowledge check: List the uniform and PPE items required at your site and explain how you report a fitness concern.']}
      ],
      takeaways:['Uniform and grooming support identification, safety and public confidence.','PPE requirements depend on the actual hazards and site instructions.','Report illness, injury or impairment that may affect safe duty.'],
      checklist:['My uniform and ID meet site requirements.','My footwear and PPE are safe and serviceable.','I follow the site’s hygiene requirements.','I know how to report a fitness-for-duty concern.']
    },
    4: {
      summary:'This lesson explains discipline, integrity, punctuality, confidentiality, impartiality and ethical conduct in everyday security work.',
      sections:[
        {heading:'1. Learning Objectives',paragraphs:['Explain discipline and work ethics in security operations.','Recognize conflicts of interest, bribery, discrimination and confidentiality risks.','Choose professional responses to pressure, mistakes and complaints.']},
        {heading:'2. Discipline in Daily Work',paragraphs:['Discipline is consistent, reliable conduct: reporting on time, following instructions, maintaining alertness, wearing the correct uniform, completing records and respecting the chain of command. It also includes using breaks properly and returning to the post on time.','A disciplined guard does not sleep on duty, abandon a post, misuse a phone, argue with visitors or ignore alarms. If an instruction is unclear or appears unsafe or unlawful, seek clarification rather than blindly improvising.']},
        {heading:'3. Integrity and Ethical Conduct',paragraphs:['Integrity means telling the truth, refusing unauthorized benefits, protecting property and reporting errors. Never accept cash, gifts or favours in exchange for access, ignoring a rule or changing a register. Report attempted bribery through the approved channel.','Apply rules consistently. Do not target a person because of appearance, language, caste, religion, gender, disability or personal disagreement. Make decisions based on authorization and observable conduct, not stereotypes.','Confidentiality means sharing workplace, resident, patient, employee and security information only with authorized persons for a legitimate work purpose. Do not photograph or post incidents, visitor details, CCTV screens, patient information or access credentials on social media.']},
        {heading:'4. Managing Pressure and Mistakes',paragraphs:['A senior person, resident or visitor may pressure a guard to bypass a procedure. Remain respectful, explain the approved process and seek confirmation from the authorized person. Do not trade access for personal benefit.','If you make a mistake, report it promptly, preserve the original record where required and follow the correction process. Never backdate, erase or fabricate an entry.']},
        {heading:'5. Practical Examples',paragraphs:['A delivery person offers money to avoid the visitor register. Refuse politely and follow the same entry process.','A colleague asks for a resident’s phone number for a personal reason. Do not disclose it; refer the request to the authorized office.','A guard notices a wrong time in an occurrence-book entry. Follow the site’s correction method, such as a single-line correction with initials and time where that is the approved practice; never erase or conceal the original entry.']},
        {heading:'6. SOP: Ethical Decision',paragraphs:['Identify the actual request and the relevant site rule. Check whether the person making the request is authorized.','If uncertain, pause the action and contact the supervisor or authorized department. Explain the facts without personal accusations.','Record material events accurately and report any attempted bribery, intimidation, discrimination or confidentiality breach through the approved channel.']},
        {heading:'7. Do’s, Don’ts and Case Study',paragraphs:['DO: be honest, punctual, fair, respectful and discreet. DON’T: accept bribes, misuse information, falsify records, discriminate or retaliate against complainants.','Case: A familiar visitor asks to enter without approval and offers a tip. The guard refuses the offer, follows the same approval process used for all visitors and reports the attempted bypass to the supervisor.']},
        {heading:'8. Questions, MCQ and Knowledge Check',paragraphs:['Q: What is integrity? A: Honest and accountable conduct, including refusing unauthorized benefits and reporting facts truthfully.','Q: May a guard share a visitor’s personal details with a friend? A: No, not without authorized work purpose and permission under applicable rules.','MCQ: A bribe is offered to bypass entry control. (A) Accept it (B) Refuse and report as required (C) Ignore the register (D) Share the money. Answer: B.','MCQ: An incorrect official entry should be (A) erased secretly (B) left misleading (C) corrected using approved procedure while preserving record integrity (D) backdated. Answer: C.','Knowledge check: Describe how you would respond to pressure from a senior visitor to ignore an access rule.']}
      ],
      takeaways:['Discipline is consistent performance, not aggression or blind obedience.','Integrity requires refusing bribes and keeping accurate records.','Protect confidentiality and apply procedures impartially.'],
      checklist:['I understand the site’s conduct and confidentiality rules.','I know how to report attempted bribery or intimidation.','I will not alter or fabricate official records.','I apply access rules consistently and respectfully.']
    },
    5: {
      summary:'This lesson develops clear, respectful communication for gate duties, visitor assistance, radio use, complaints and incident escalation.',
      sections:[
        {heading:'1. Learning Objectives',paragraphs:['Use clear and courteous language with visitors, residents, patients, employees and colleagues.','Listen actively, ask relevant questions and confirm important information.','Communicate urgent facts through the correct channel without spreading rumours.']},
        {heading:'2. Principles of Professional Communication',paragraphs:['Good communication is clear, brief, accurate, respectful and appropriate to the situation. Use simple words and a calm tone. Avoid insults, sarcasm, threats, shouting and unnecessary arguments.','Listen without interrupting. Confirm names, locations, vehicle details or instructions when needed. If you do not understand a language or instruction, ask for clarification or contact a colleague or supervisor who can assist. Never pretend to understand a safety-critical message.','Use neutral, factual language. Say “Entry approval is not yet confirmed” rather than “You are suspicious”. Describe what happened, not what you assume about a person.']},
        {heading:'3. Workplace Etiquette and Service',paragraphs:['Greet people politely, provide directions when known and refer questions outside your role to reception or the appropriate department. Maintain a professional distance and respect personal space.','Do not disclose internal phone numbers, staff schedules, patient details, resident information, security arrangements or camera locations to unauthorized people. Do not discuss confidential incidents in public areas.','When a person is upset, allow them to explain, acknowledge the concern and state the next step. Do not promise an outcome that you cannot authorize.']},
        {heading:'4. Communication During Incidents',paragraphs:['An urgent message should identify who is calling, the exact location, what has happened, immediate hazards and what assistance is required. Use the site’s emergency code or channel only as trained.','Keep messages short and avoid speculation. Repeat critical details back to confirm understanding. Do not use personal social-media groups as a substitute for the official emergency communication channel.']},
        {heading:'5. Practical Examples',paragraphs:['Gate: “Good morning. May I confirm the flat or office you are visiting so I can request approval?”','Hospital: “This area is restricted. I will contact the authorized staff member to confirm access.”','Incident: “Control, this is Gate Two. A vehicle has blocked the ambulance route. Please send the duty supervisor to Gate Two.”']},
        {heading:'6. SOP: Handling a Complaint',paragraphs:['Listen calmly and do not interrupt unless immediate safety requires it. Keep a respectful tone and do not argue.','Clarify the issue using short questions. Do not collect unnecessary personal information.','Explain the procedure and refer the matter to the authorized supervisor or department. Record the complaint if the site procedure requires it.']},
        {heading:'7. Do’s, Don’ts and Case Study',paragraphs:['DO: listen, speak clearly, confirm critical details and use approved communication channels. DON’T: gossip, disclose private information, use abusive language or send unverified incident messages.','Case: A visitor complains loudly about waiting for approval. The guard listens, explains that confirmation is required for everyone, contacts the host and informs the supervisor if the disturbance continues.']},
        {heading:'8. Questions, MCQ and Knowledge Check',paragraphs:['Q: What should an incident radio message contain? A: Caller identity, location, observed facts, immediate risk and assistance required.','Q: Should a guard promise that a complaint will be resolved immediately? A: No. Explain the next step and refer it to the authorized person.','MCQ: The best communication style is (A) insulting (B) vague (C) clear, brief and respectful (D) threatening. Answer: C.','MCQ: If a critical instruction is unclear, you should (A) guess (B) seek clarification (C) ignore it (D) forward a rumour. Answer: B.','Knowledge check: Give an example of a clear emergency message using your site’s location names.']}
      ],
      takeaways:['Use calm, clear and factual language.','Listen and confirm important information.','Protect confidential information and use official channels.'],
      checklist:['I can give a polite access-control instruction.','I can listen and clarify a complaint.','I know the official emergency communication channel.','I avoid assumptions, gossip and disclosure of private details.']
    },
    6: {
      summary:'This lesson introduces prevention, deterrence, observation, access control, layered protection and risk-based awareness as the foundations of everyday security.',
      sections:[
        {heading:'1. Learning Objectives',paragraphs:['Explain prevention, deterrence, detection, response and recovery at a basic level.','Recognize how people, procedures, physical barriers and technology work together.','Identify a hazard or security weakness and report it using facts.']},
        {heading:'2. Basic Security Principles',paragraphs:['Prevention aims to reduce the chance of an incident. Examples include controlled entry, secure storage, good lighting, clear procedures and regular patrols.','Deterrence makes unauthorized activity more difficult or less attractive through visible security presence, signage, access barriers and consistent checks. Deterrence does not guarantee that an incident cannot occur.','Detection means noticing an event or condition promptly through observation, alarms, CCTV or reports. Response means taking safe, authorized action and calling the right assistance. Recovery includes preserving records, restoring safe operations and learning from the event.']},
        {heading:'3. Layered Security and Risk Awareness',paragraphs:['Security works best in layers: outer boundary, gate or reception, internal restricted areas, asset protection, staff awareness and incident reporting. If one layer fails, another may still reduce harm.','Risk can be considered through the hazard or threat, the weakness that may be exploited, the likelihood of occurrence and the possible impact. Guards should report observable weaknesses rather than making unsupported claims about people.','Examples of vulnerabilities include a broken gate lock, an unlit walkway, an unattended access card, a blocked fire exit, a faulty camera or an incomplete visitor record.']},
        {heading:'4. Practical Examples',paragraphs:['A society guard notices that the resident fast-track lane is being used by unverified vehicles. The guard follows the traffic instruction, records the issue and informs the supervisor about the barrier or process fault.','A hospital guard notices equipment stored in an emergency corridor. The guard informs the responsible department and supervisor promptly so that the route can be cleared safely.','An industrial guard finds a damaged section of boundary fencing. The guard avoids entering an unsafe area alone, reports the exact location and follows the patrol escalation procedure.']},
        {heading:'5. SOP: Observe, Assess and Report',paragraphs:['Observe the condition or activity from a safe position. Note time, exact location, what you directly saw or heard and any immediate hazard.','Do not touch unknown objects, enter unsafe areas or confront a person unnecessarily. Protect people from immediate danger only when it is safe and within your training.','Inform the control room or supervisor through the approved channel. Follow instructions, preserve relevant records and complete the required report.']},
        {heading:'6. Do’s and Don’ts',paragraphs:['DO: remain alert, check assigned security layers, report defects and use facts. DON’T: assume guilt from appearance, touch suspicious objects, ignore alarms or conduct risky investigations alone.']},
        {heading:'7. Case Study: Blocked Emergency Exit',paragraphs:['During a routine round, a guard sees cartons stored in front of a marked emergency exit. No emergency is in progress, but the route is obstructed.','The guard reports the exact location to the supervisor and the responsible department, follows the site’s process to have the obstruction removed and records the follow-up. The guard does not move heavy or hazardous items without authorization or training.','Learning point: security awareness includes identifying unsafe conditions before an emergency occurs.']},
        {heading:'8. Questions, MCQ and Knowledge Check',paragraphs:['Q: What is layered security? A: Using multiple complementary controls so one failed control does not expose the entire site.','Q: What details should a guard report about a defect? A: Time, location, observed condition, immediate risk and action taken or assistance required.','MCQ: A broken boundary light should be (A) ignored (B) reported with its location (C) hidden (D) repaired without training. Answer: B.','MCQ: Security observation should be based on (A) stereotypes (B) rumours (C) observable facts (D) personal dislike. Answer: C.','Knowledge check: Identify three security layers at your workplace and one weakness that should be reported.']}
      ],
      takeaways:['Security combines prevention, deterrence, detection, response and recovery.','Layered controls reduce reliance on a single guard or device.','Report hazards and weaknesses using accurate observations, not assumptions.'],
      checklist:['I can explain the basic security principles.','I can identify at least three security layers at my site.','I know how to report a hazard or weakness safely.','I avoid touching unknown objects or investigating beyond my training.']
    }
  };

  const chapters = [];
  parts.forEach((part) => part.lessons.forEach((lesson, index) => {
    const num = (part.id - 1) * 6 + index + 1;
    const ch = {
      num, id:'lesson-' + String(num).padStart(2,'0'),
      partId:part.id, partCode:part.code, partTitle:part.title,
      title:lesson[0], minutes:num === 1 ? 18 : 12, focus:lesson[1],
      summary:num === 1 ? lessonOne.summary : (developedLessons[num] ? developedLessons[num].summary : 'This lesson covers ' + lesson[1].toLowerCase() + ' in practical Indian security operations. Detailed training content is being prepared in the approved lesson format.'),
      sections:num === 1 ? lessonOne.sections : (developedLessons[num] ? developedLessons[num].sections : [
        {heading:'Learning Objectives',paragraphs:['Understand the purpose, responsibilities and safe working practices related to ' + lesson[0] + '.','Apply the site-approved procedure, communicate clearly and recognize when a matter must be escalated to a supervisor or emergency responder.']},
        {heading:'Core Training Content',paragraphs:['The key operational focus is ' + lesson[1] + '. Follow the written site instructions and apply the same standard consistently to all persons. Verify facts before taking action, protect privacy and avoid assumptions.','Maintain personal safety and the safety of others. Do not take risks beyond your training, do not use unauthorized force and do not leave an assigned post without relief or authorization. Record relevant events promptly and accurately.']},
        {heading:'Practical Application in India',paragraphs:['At a residential, hospital, office or industrial site, use the approved register, pass, communication channel and escalation chain relevant to the post. If information is missing or contradictory, pause the process safely and contact the authorized supervisor.']},
        {heading:'SOP, Do’s and Don’ts',paragraphs:['SOP: receive instructions; check the assigned equipment; follow the site procedure; communicate exceptions to the supervisor; document actions and hand over pending matters.','Do: remain calm, respectful, alert and factual. Don’t: improvise authority, discriminate, disclose confidential information, falsify records or act beyond your training.']},
        {heading:'Knowledge Check',paragraphs:['Explain the main risks connected with ' + lesson[1] + '. State the correct first action, who must be informed and what information should be recorded.']}
      ]),
      takeaways:num === 1 ? lessonOne.takeaways : (developedLessons[num] ? developedLessons[num].takeaways : ['Follow the approved site procedure for ' + lesson[1] + '.','Protect people, property, privacy and your own safety.','Escalate exceptions promptly and keep factual records.']),
      checklist:num === 1 ? lessonOne.checklist : (developedLessons[num] ? developedLessons[num].checklist : ['I can explain the purpose of this lesson.','I know the site procedure and escalation contact.','I can identify unsafe or unauthorized actions.','I can record and hand over relevant information.'])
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