export interface Experience {
  id: string
  title: string
  organization: string
  period: string
  description: string
  bullets?: string[]
  tags: string[]
  highlight?: boolean
  sector: 'commercial' | 'government'
}

export const experiences: Experience[] = [
  {
    id: 'oracle-principal',
    title: 'Principal Site Reliability Developer',
    organization: 'Oracle Cloud Infrastructure',
    period: 'Dec 2025 - Present',
    description: 'Building and maintaining highly available cloud infrastructure services at scale.',
    tags: ['Cloud', 'SRE', 'Distributed Systems', 'Automation'],
    highlight: true,
    sector: 'commercial',
  },
  {
    id: 'oracle-senior',
    title: 'Senior Site Reliability Developer',
    organization: 'Oracle Cloud Infrastructure',
    period: 'Feb 2023 - Dec 2025',
    description: 'Joined Oracle Cloud Infrastructure to work on backbone systems that keep the cloud running. Promoted to Principal.',
    tags: ['Cloud', 'SRE', 'Distributed Systems', 'Automation'],
    sector: 'commercial',
  },
  {
    id: 'cia-sdm',
    title: 'Software Development Manager, Branch Chief',
    organization: 'Central Intelligence Agency',
    period: 'Aug 2021 - Feb 2023',
    description: 'Manager, technical lead, and subject matter expert for a mid-sized, cross-functional team of government staff and contractors responsible for developing and operating a proprietary distributed messaging application, its supporting infrastructure, and associated network.',
    bullets: [
      'Led multi-million dollar budget development and roadmap execution, strategically aligning resources with organizational objectives to drive mission-critical outcomes.',
      'Led engineering on new capabilities, expanding the branch\'s core portfolio offerings.',
      'Directed team through cybersecurity accreditation of system components securing ongoing Authority to Operate (ATO) for systems within our portfolio.',
    ],
    tags: ['Leadership', 'Distributed Systems', 'Cloud Architecture', 'Agile', 'Risk Management'],
    sector: 'government',
  },
  {
    id: 'cia-satellite',
    title: 'Satellite Engineer',
    organization: 'Central Intelligence Agency',
    period: 'Jun 2018 - Aug 2021',
    description: 'Satellite engineer at communication relay facility managing and improving critical secure communication systems. Rapidly rose to global lead and subject matter expert for satellite communication systems.',
    bullets: [
      'Closed performance visibility gaps by developing and integrating KPIs for global satellite systems enhancing operational insight and driving data-informed decision making.',
      'Architect for solutions to bridge self-identified satellite system gaps and securing funding for first system deployment.',
      'Guided and mentored junior engineers and managed student interns on technical systems, engineering best practices, and organizational processes.',
    ],
    tags: ['Satellite Communications', 'Distributed Systems', 'Architecture Design', 'Mentorship', 'KPIs'],
    sector: 'government',
  },
  {
    id: 'cia-lead',
    title: 'Engineering Team Lead',
    organization: 'Central Intelligence Agency',
    period: 'Oct 2016 - Jun 2018',
    description: 'Served as the forward deployed enterprise liaison to the Counterterrorism Mission Center, bringing knowledge of enterprise services to deliver agile and adaptable technical solutions that can be scaled at a moment\'s notice.',
    bullets: [
      'Promoted to team lead after previous lead\'s abrupt departing, restoring project momentum and team morale.',
      'Architected and delivered a multinetwork logging solution to enable data correlation across system components for both system administrators and cybersecurity response teams.',
      'Led an engineering team to deliver the migration of analog WAN circuits to digital for critical platform command and control.',
    ],
    tags: ['Leadership', 'Splunk', 'Cisco', 'Networking', 'Cybersecurity'],
    sector: 'government',
  },
  {
    id: 'cia-dev',
    title: 'Software Engineer',
    organization: 'Central Intelligence Agency',
    period: 'Jul 2014 - Oct 2016',
    description: 'Delivered the organization\'s first network automation capability as the lead developer and system architect, designing and implementing core Java-based backend services and APIs to automate critical network functions across thousands of network devices.',
    bullets: [
      'This foundational work enabled scalable network infrastructure, reduced manual intervention, and increased operational efficiency.',
      'Developed detections for network baseline drift and either automatically remediated the baseline drift or alarmed on the drift, depending on the risk of the change.',
      'Established and chaired network automation tiger team to set organizational standards for enterprise networks to enable automation to enforce against agreed upon baselines.',
    ],
    tags: ['Java', 'MySQL', 'Network Automation', 'Cisco', 'Jenkins', 'Git'],
    sector: 'government',
  },
  {
    id: 'cia-intern',
    title: 'Student Intern',
    organization: 'Central Intelligence Agency',
    period: 'May 2012 - Aug 2013',
    description: 'Summer internship program across two years, gaining foundational experience in enterprise systems.',
    tags: ['Internship', 'Learning'],
    sector: 'government',
  },
]
