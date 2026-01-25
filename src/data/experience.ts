export interface Experience {
  id: string
  title: string
  organization: string
  period: string
  description: string
  tags: string[]
  highlight?: boolean
}

export const experiences: Experience[] = [
  {
    id: 'oracle-sre',
    title: 'SRE / Software Development Engineer',
    organization: 'Oracle Cloud Infrastructure',
    period: '2022 - Present',
    description: 'Building and maintaining highly available cloud infrastructure services at scale.',
    tags: ['Cloud', 'SRE', 'Distributed Systems', 'Automation'],
    highlight: true,
  },
  {
    id: 'fed-sdm',
    title: 'Software Development Manager',
    organization: 'Federal Government',
    period: '2020 - 2022',
    description: 'Led development of a proprietary, highly audited messaging application with strict compliance requirements.',
    tags: ['Leadership', 'Security', 'Compliance', 'Messaging Systems'],
  },
  {
    id: 'fed-lead',
    title: 'Engineering Team Lead',
    organization: 'Federal Government',
    period: '2017 - 2020',
    description: 'Led engineers across the full stack - from physical infrastructure (Layer 1) to application layer (Layer 7) and beyond.',
    tags: ['Leadership', 'Full Stack', 'Network Engineering', 'Infrastructure'],
  },
  {
    id: 'fed-satellite',
    title: 'Satellite Engineer',
    organization: 'Federal Government',
    period: '2015 - 2017',
    description: 'Designed and maintained satellite communication systems for mission-critical operations.',
    tags: ['Satellite Systems', 'RF Engineering', 'Communications'],
  },
  {
    id: 'fed-dev',
    title: 'Software Developer',
    organization: 'Federal Government',
    period: '2012 - 2015',
    description: 'Developed network automation tooling to streamline operations and reduce manual intervention.',
    tags: ['Python', 'Network Automation', 'Scripting', 'DevOps'],
  },
]
