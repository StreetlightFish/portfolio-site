export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  link?: string
  github?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'network-automation',
    title: 'Network Automation Platform',
    description: 'Built a comprehensive network automation platform that reduced manual configuration tasks by 80% and improved deployment consistency across hundreds of devices.',
    tags: ['Python', 'Ansible', 'Network Engineering', 'Automation'],
    featured: true,
  },
  {
    id: 'secure-messaging',
    title: 'Secure Messaging System',
    description: 'Led the development of a proprietary messaging application meeting strict security and audit requirements for sensitive communications.',
    tags: ['Security', 'Encryption', 'Compliance', 'Architecture'],
    featured: true,
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud Infrastructure Services',
    description: 'Designed and maintained highly available services supporting millions of requests, focusing on reliability and performance.',
    tags: ['Cloud', 'Distributed Systems', 'SRE', 'Observability'],
    featured: true,
  },
  {
    id: 'satellite-comms',
    title: 'Satellite Communication Systems',
    description: 'Engineered satellite communication solutions for mission-critical operations with 99.9% uptime requirements.',
    tags: ['Satellite', 'RF Systems', 'High Availability', 'Communications'],
  },
  {
    id: 'monitoring-platform',
    title: 'Infrastructure Monitoring Platform',
    description: 'Created a unified monitoring solution providing real-time visibility across hybrid infrastructure environments.',
    tags: ['Monitoring', 'Observability', 'Metrics', 'Alerting'],
  },
]
