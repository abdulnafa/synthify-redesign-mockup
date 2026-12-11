// Content incorporated from the client-supplied synthify-website (1).html.
// Assets are extracted without transformation; unconfirmed portraits/roles stay explicit.
export const companyContent = {
  intro: 'Synthify HR Solutions is a Dubai-based HR and management consultancy serving the UAE and GCC.',
  overview: 'We help organisations attract talent, strengthen workforce capability, improve HR functions and support business growth.',
  vision: 'To be the most trusted people and talent partner in the GCC, known for the quality of our people and our relationships.',
  mission: 'To connect ambitious organisations with the right people through specialist expertise, honest advice and thoughtful candidate care.',
  values: [
    { title: 'Integrity', description: 'We act honestly with clients and candidates.' },
    { title: 'Partnership', description: 'We work as an extension of your team.' },
    { title: 'Specialist depth', description: 'We build real knowledge of the sectors we serve.' },
    { title: 'Respect for people', description: 'Every candidate and colleague is treated with care.' },
    { title: 'Accountability', description: 'We deliver what we commit to.' },
  ],
}

export const whySynthify = [
  { title: 'UAE and GCC market understanding', description: 'Local insight that shapes every search and recommendation.' },
  { title: 'Industry-focused recruitment expertise', description: 'Specialist recruiters who work in your sector.' },
  { title: 'Executive and specialist talent acquisition', description: 'From leadership appointments to hard-to-find specialists.' },
  { title: 'Strategic HR consulting', description: 'Practical advice that strengthens your people function.' },
  { title: 'Tailored workforce solutions', description: 'Services shaped around your organisation, not a template.' },
  { title: 'Human-centred service delivery', description: 'Clear communication and care for clients and candidates.' },
]

export const offices = [
  { country: 'UAE', address: 'Al Karama, Dubai, UAE' },
  { country: 'Pakistan', address: 'House # 975, SMCHS, Karachi, Pakistan' },
  { country: 'KSA', address: null, status: 'Coming soon' },
]

export const upcomingInsights = [
  { title: 'Hiring for capability, not just experience', excerpt: 'Looking beyond job titles to the skills that matter next.', category: 'Hiring' },
  { title: 'Nationalization in workforce strategy', excerpt: 'Building sustainable national talent pipelines.', category: 'Nationalization' },
  { title: 'Hiring in the GCC', excerpt: 'What employers should know about the regional market.', category: 'GCC market' },
]

export const referenceServices = [
  { slug: 'recruitment', title: 'Recruitment & Talent Acquisition', shortTitle: 'Recruitment', summary: 'Permanent, contract and high-volume hiring across the UAE and GCC.', image: './assets/generated/workforce-planning.webp' },
  { slug: 'executive-search', title: 'Executive Search', shortTitle: 'Executive Search', summary: 'Discreet search for senior and board-level appointments.', image: './assets/generated/hero-team.webp' },
  { slug: 'hr-advisory', title: 'HR Consultancy & Advisory', shortTitle: 'HR Consultancy & Advisory', summary: 'Practical HR guidance for a stronger, more productive workforce.', image: './assets/generated/gcc-expertise.webp' },
  { slug: 'training', title: 'Training & Development', shortTitle: 'Training & Development', summary: 'Building workforce capability for long-term success.', image: './assets/generated/career-conversation.webp' },
  { slug: 'nationalization', title: 'Nationalization', shortTitle: 'Nationalization', summary: 'Emiratization and Saudization recruitment and workforce planning.', image: './assets/generated/gcc-expertise.webp' },
  { slug: 'hr-outsourcing-bpo', title: 'HR Outsourcing & BPO', shortTitle: 'HR Outsourcing & BPO', summary: 'Flexible HR administration and outsourced workforce solutions.', image: './assets/generated/workforce-planning.webp' },
]

export const referenceServiceDetails = {
  recruitment: {
    title: 'Recruitment & Talent Acquisition',
    lede: 'End-to-end hiring support for organisations that need the right people, quickly and with confidence.',
    overview: 'Permanent, contract and project hiring built around the brief, the market and the people your organisation needs.',
    deliverables: ['Permanent placements', 'Contract and temporary staffing', 'High-volume and project hiring', 'Candidate screening and assessment'],
    capabilities: [
      { title: 'Sector-specialist recruiters', description: 'Briefs go to recruiters who work in your industry.' },
      { title: 'Market mapping & sourcing', description: 'Active and passive candidates across the UAE and GCC.' },
      { title: 'Screening & shortlisting', description: 'Only candidates who fit the brief reach you.' },
    ],
    benefits: ['Faster, better-matched hiring', 'Recruiters who understand your sector', 'Clear communication and accountable delivery'],
    process: ['Understand the brief', 'Source candidates', 'Assess and shortlist', 'Support offer and onboarding'],
    idealFor: ['Permanent appointments', 'Contract and temporary staffing', 'High-volume recruitment', 'Project-based hiring'],
    relatedIndustries: ['technology-ai-it', 'banking-financial-services', 'healthcare', 'real-estate', 'hospitality', 'retail-ecommerce'],
  },
  'executive-search': {
    title: 'Executive Search',
    lede: 'Targeted search for the leaders your organisation depends on, handled with discretion.',
    overview: 'A considered search and evaluation process for roles where judgement, discretion and fit matter.',
    deliverables: ['Leadership and C-suite search', 'Market mapping', 'Confidential candidate approaches', 'Succession support'],
    capabilities: [
      { title: 'Confidential engagement', description: 'Sensitive appointments handled discreetly.' },
      { title: 'Targeted mapping', description: 'Focused identification of the right leaders.' },
      { title: 'Leadership fit', description: 'Assessment of capability and culture fit.' },
    ],
    benefits: ['Access to candidates not actively looking', 'Discretion for sensitive roles', 'Fit with your strategy and culture'],
    process: ['Define the search brief', 'Map and approach talent', 'Assess and shortlist', 'Coordinate offer and placement'],
    idealFor: ['Leadership appointments', 'Senior and board-level roles', 'Confidential searches', 'Succession planning'],
    relatedIndustries: ['banking-financial-services', 'insurance-reinsurance', 'professional-services', 'healthcare', 'real-estate', 'technology-ai-it'],
  },
  'hr-advisory': {
    title: 'HR Consultancy & Advisory',
    lede: 'Practical advice that helps organisations build a more effective people function.',
    overview: 'People strategies and operating structures shaped around business goals, growth and change.',
    deliverables: ['HR policies and handbooks', 'Organisation design and structure', 'Performance and reward frameworks', 'HR function review'],
    capabilities: [
      { title: 'HR policy & compliance', description: 'Clear policies and employee handbooks.' },
      { title: 'Organisation design', description: 'Structures and roles that fit your growth plans.' },
      { title: 'Performance & reward', description: 'Frameworks that motivate and retain people.' },
    ],
    benefits: ['Clearer roles and processes', 'Policies built for your operating context', 'A more effective people function'],
    process: ['Understand the business context', 'Identify people and process gaps', 'Design the solution', 'Support implementation'],
    idealFor: ['Companies scaling or restructuring', 'Organisations reviewing HR processes', 'Teams developing performance frameworks', 'Leadership teams managing change'],
    relatedIndustries: ['professional-services', 'manufacturing', 'construction', 'retail-ecommerce', 'government-education', 'logistics-aviation'],
  },
  training: {
    title: 'Training & Development',
    lede: 'Learning programmes that strengthen capability, leadership and performance.',
    overview: 'Practical learning programmes that connect individual development with organisational goals.',
    deliverables: ['Leadership and management', 'Professional and soft skills', 'Industry and compliance learning', 'Custom programmes'],
    capabilities: [
      { title: 'Leadership & management', description: 'From first-time managers to senior leaders.' },
      { title: 'Professional & soft skills', description: 'Communication, performance and teamwork.' },
      { title: 'Industry & compliance', description: 'Sector-specific and regulatory learning.' },
    ],
    benefits: ['Stronger leadership bench', 'Teams with sharper skills', 'Learning tied to business goals'],
    process: ['Identify priority skills', 'Design the programme', 'Deliver practical sessions', 'Support application'],
    idealFor: ['Organisations developing future leaders', 'Teams building professional skills', 'Industry-specific learning', 'Custom workforce development'],
    relatedIndustries: ['banking-financial-services', 'healthcare', 'hospitality', 'construction', 'government-education', 'telecom-media'],
  },
  nationalization: {
    title: 'Nationalization – Emiratization & Saudization',
    lede: 'Dedicated specialists help you attract, place and retain national talent as part of a long-term workforce plan.',
    overview: 'Build a national workforce that lasts, from first hire to long-term retention.',
    deliverables: ['Emiratization recruitment', 'Saudization recruitment', 'Workforce planning', 'Onboarding and retention support'],
    capabilities: [
      { title: 'Emiratization', description: 'UAE national talent attraction and placement.', to: '/emiratization' },
      { title: 'Saudization', description: 'Saudi national talent for KSA operations.', to: '/saudization' },
      { title: 'Workforce planning', description: 'Aligning national talent with business needs.' },
    ],
    benefits: ['A sustainable national talent pipeline', 'Specialist support in each market', 'Hiring aligned with your goals'],
    process: ['Understand workforce goals', 'Map national talent', 'Assess and place', 'Support onboarding and retention'],
    idealFor: ['UAE national recruitment', 'Saudi national recruitment', 'Long-term workforce planning', 'National talent development and retention'],
    relatedIndustries: ['banking-financial-services', 'insurance-reinsurance', 'healthcare', 'government-education', 'telecom-media', 'retail-ecommerce'],
  },
  'hr-outsourcing-bpo': {
    title: 'HR Outsourcing & BPO',
    lede: 'Flexible support that lets you focus on your business while we handle HR operations.',
    overview: 'Flexible HR administration and outsourced workforce solutions, shaped around your operational needs.',
    deliverables: ['HR administration', 'Payroll support', 'Recruitment process outsourcing', 'Employee lifecycle support'],
    capabilities: [
      { title: 'HR administration', description: 'Day-to-day HR operations handled for you.' },
      { title: 'Payroll support', description: 'Accurate, on-time payroll processing support.', to: '/services/payroll-solutions' },
      { title: 'Recruitment outsourcing', description: 'Hiring delivered as a managed service.' },
    ],
    benefits: ['Lower administrative load', 'Flexible capacity as you grow', 'Consistent HR operations'],
    process: ['Understand the brief', 'Agree the scope', 'Deliver the support', 'Review the outcome'],
    idealFor: ['HR teams needing operational support', 'Growing organisations', 'Employers reviewing payroll workflows', 'Managed recruitment programmes'],
    relatedIndustries: ['logistics-aviation', 'retail-ecommerce', 'hospitality', 'manufacturing', 'construction', 'professional-services'],
  },
}

const industryContent = [
  { slug: 'technology-ai-it', label: 'Technology, AI & IT', description: 'Software, data and AI talent for organisations building digital capability.', dedicatedRecruiter: false, roles: ['Software engineering', 'Data & AI', 'Cybersecurity', 'IT infrastructure', 'Digital transformation'] },
  { slug: 'construction', label: 'Construction & Infrastructure', description: 'Project and site leadership for contractors, consultancies and developers.', dedicatedRecruiter: false, roles: ['Project management', 'Engineering', 'Quantity surveying', 'HSE', 'Site leadership'] },
  { slug: 'real-estate', label: 'Real Estate & Property', description: 'Talent for developers, brokerages, property management and facilities businesses.', dedicatedRecruiter: true, roles: ['Sales & leasing', 'Development', 'Property management', 'Facilities', 'Asset management'] },
  { slug: 'oil-gas-energy', label: 'Oil, Gas & Energy', description: 'Technical and commercial professionals for oil, gas, power and renewables.', dedicatedRecruiter: false, roles: ['Engineering', 'Operations', 'HSE', 'Procurement', 'Renewable energy'] },
  { slug: 'banking-financial-services', label: 'Banking & Financial Services', description: 'Professionals for banks, lenders and financial institutions.', dedicatedRecruiter: true, roles: ['Relationship management', 'Risk & compliance', 'Finance', 'Operations', 'Wealth management'] },
  { slug: 'healthcare', label: 'Hospitals & Healthcare', description: 'Leadership, specialist and support talent for hospitals, clinics and healthcare groups.', dedicatedRecruiter: true, roles: ['Healthcare management', 'Specialist & allied roles', 'Administration', 'Finance & operations'] },
  { slug: 'manufacturing', label: 'Manufacturing & Industrial', description: 'Plant, operations and quality talent for manufacturers and industrial businesses.', dedicatedRecruiter: false, roles: ['Operations', 'Quality', 'Engineering', 'Production', 'Supply chain'] },
  { slug: 'professional-services', label: 'Professional Services', description: 'Talent for tax, audit, advisory and consulting firms.', dedicatedRecruiter: true, roles: ['Audit', 'Tax', 'Advisory', 'Consulting', 'Finance leadership'] },
  { slug: 'insurance-reinsurance', label: 'Insurance & Reinsurance', description: 'Specialists for insurers, reinsurers, brokers and intermediaries.', dedicatedRecruiter: true, roles: ['Underwriting', 'Claims', 'Actuarial', 'Distribution', 'Reinsurance'] },
  { slug: 'hospitality', label: 'Hospitality, Tourism & Food Services', description: 'People for hotels, restaurants, tourism and food-service businesses.', dedicatedRecruiter: true, roles: ['Hotel operations', 'Food & beverage', 'Guest experience', 'Tourism', 'Sales'] },
  { slug: 'logistics-aviation', label: 'Logistics, Aviation & Supply Chain', description: 'Operations and planning talent across logistics, aviation and supply chain.', dedicatedRecruiter: false, roles: ['Logistics operations', 'Aviation', 'Procurement', 'Warehousing', 'Supply chain planning'] },
  { slug: 'retail-ecommerce', label: 'Retail, E-commerce & FMCG', description: 'Commercial and operations talent for retailers, online businesses and FMCG brands.', dedicatedRecruiter: false, roles: ['Retail operations', 'E-commerce', 'Merchandising', 'Sales & distribution', 'Marketing'] },
  { slug: 'fintech', label: 'FinTech & Digital Payments', description: 'Product, technology and risk talent for FinTech and payments businesses.', dedicatedRecruiter: true, roles: ['Product', 'Engineering', 'Payments operations', 'Risk & compliance', 'Growth'] },
  { slug: 'government-education', label: 'Government, Public Sector & Education', description: 'Leadership and programme talent for public sector bodies and education institutions.', dedicatedRecruiter: false, roles: ['Public sector leadership', 'Programme management', 'Education leadership', 'Policy & strategy', 'Nationalization programmes'] },
  { slug: 'telecom-media', label: 'Telecom & Media', description: 'Technical, commercial and content talent for telecom and media businesses.', dedicatedRecruiter: false, roles: ['Network & engineering', 'Sales & marketing', 'Content & production', 'Digital media', 'Customer operations'] },
  { slug: 'printing-packaging', label: 'Printing & Packaging', description: 'Production and commercial talent for print and packaging businesses.', dedicatedRecruiter: false, roles: ['Production', 'Print & packaging operations', 'Sales', 'Quality', 'Supply chain'] },
  { slug: 'security-risk', label: 'Security, Risk & Life Safety', description: 'Specialists in security, resilience, fire and life safety.', dedicatedRecruiter: false, roles: ['Security management', 'Risk & resilience', 'Fire & life safety', 'HSE', 'Facilities protection'] },
]

export const referenceSectors = industryContent.map((industry) => ({
  ...industry,
  image: `./assets/reference/industry-${industry.slug}-card.webp`,
  heroImage: `./assets/reference/industry-${industry.slug}-hero.webp`,
  detailImage: ['professional-services', 'retail-ecommerce'].includes(industry.slug)
    ? null : `./assets/reference/industry-${industry.slug}-detail.webp`,
}))

export const referenceTeamMembers = [
  { name: 'Shahbaz Ahmed', title: 'CEO & HR Consultant', image: './assets/team/shahbaz-ahmed.jpg', email: 'shahbaz@synthify.ae', founding: true, bio: 'Leads Synthify’s direction and HR consulting approach, connecting people strategy with business priorities.' },
  { name: 'Umar Farooqui', title: 'Team Lead – Recruitment & Operations', image: './assets/reference/team-umar-farooqui.jpg', email: 'umar@synthify.ae', founding: true, featured: true, imagePosition: '50% 12%', bio: 'Leads recruitment delivery and operations, with a focus on specialist hiring across the UAE and GCC.' },
  { name: 'Sana Sadaf', title: 'Emiratization Specialist', image: null, founding: false },
  { name: 'Syed Daniyal', title: 'Saudization Specialist', image: null, founding: false },
  { name: 'Ayesha Parveen', title: 'Insurance & Reinsurance', image: './assets/reference/team-ayesha-parveen.jpg', founding: false, featured: true, imagePosition: '50% 20%' },
  { name: 'Hina Shahbaz', title: 'Hospitals & Healthcare', image: null, founding: false },
  { name: 'Ghazala Parveen', title: 'Hospitality, Tourism & Food Services', image: null, founding: false },
  { name: 'Prakash Timalsina', title: 'Technology, AI & IT', image: null, founding: false },
  { name: 'Hamza Ali', title: null, rolePending: true, image: './assets/reference/team-hamza-ali.jpg', email: 'hamza.ali@synthify.ae', founding: false, featured: true, imagePosition: '50% 8%' },
  { name: 'Syeda Yasmeen Fatima', title: null, rolePending: true, image: './assets/reference/team-syeda-yasmeen-fatima.jpg', founding: false, featured: true, imagePosition: '50% 12%' },
]
