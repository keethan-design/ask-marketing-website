import { INDUSTRIES } from '../../content/industries'

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services/', children: INDUSTRIES.map((i) => ({ label: i.name, to: i.path, blurb: i.cardDescription.split('. ')[0] + '.' })) },
  { label: 'About Us', to: '/about/' },
  { label: 'Contact', to: '/contact/' },
] as const

export const DROPDOWN_BLURBS: Record<string, string> = {
  '/services/real-estate/': 'Agents, teams and brokerages',
  '/services/mortgage/': 'Brokers and financial professionals',
  '/services/legal/': 'Law firms and legal professionals',
  '/services/small-business/': 'Entrepreneurs and service companies',
}
