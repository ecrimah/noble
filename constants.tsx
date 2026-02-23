
import { Service, Project, TeamMember } from './data/types.ts';

export const COMPANY_INFO = {
  name: 'Noble Service Inc',
  tagline: 'Specializes in Drill and Blast solutions for mining, quarry and construction',
  address: '9th Street Sinkor Coleman Avenue, P.O. Box 1714 Monrovia, 100 Liberia',
  email: 'nobservinc@gmail.com',
  phones: ['(+231) 770 759 724', '(+231) 880 759 724'],
  copyright: '2021 - 2022'
};

export const CEO_INFO = {
  name: 'Noble Tay',
  role: 'Chief Executive Officer',
  bio: 'With over 25 years of experience in the global mining and explosives industry, Noble Tay has led major infrastructure projects across four continents. Under his leadership, Noble Service Inc. has become a synonym for technical precision and safety. Noble is committed to sustainable mining practices and the professional development of local engineering talent.',
  portraitPlaceholder: 'CEO photo placeholder: professional portrait, vertical'
};

export const SERVICES: Service[] = [
  {
    id: 'drill-blast',
    title: 'Drill & Blast Management',
    shortDescription: 'Professional planning, design, and execution of drilling and blasting operations.',
    fullDescription: 'Professional planning, design, execution, and supervision of drilling and blasting operations for mining, quarry, and construction projects, ensuring safety, precision, and compliance.',
    details: [
      'Blast design and execution',
      'Controlled blasting',
      'Safety supervision'
    ],
    process: 'Our process utilizes proprietary modeling software to simulate blast fragmentation before a single charge is set, minimizing vibration while maximizing yield.',
    safety: 'Operations are conducted under the strictest global safety protocols with 24/7 technical oversight.',
    icon: 'Drill',
    heroPlaceholder: 'Hero placeholder: drilling and blasting operation, landscape',
    keywords: 'blast design, rock fragmentation, controlled blasting, mining explosives, blast vibration monitoring'
  },
  {
    id: 'explosives-supply',
    title: 'Explosives Supply & Handling',
    shortDescription: 'Sourcing, handling, and storage of industrial initiation systems.',
    fullDescription: 'Sourcing, handling, storage, transportation, trading, and import/export of explosives, initiation systems, and accessories for civil and industrial use. We act as an agent for major international explosive manufacturing companes in he world.',
    details: [
      'Explosives supply',
      'Storage and magazine management',
      'Import/export'
    ],
    process: 'We maintain end-to-end chain of custody tracking for all materials, from international procurement to on-site delivery.',
    safety: 'Our magazines and transport vehicles exceed all regulatory security requirements for hazardous material storage.',
    icon: 'Package',
    heroPlaceholder: 'Service placeholder: explosives storage facility, landscape',
    keywords: 'explosives procurement, detonator supply, industrial explosives storage, ammonium nitrate supply, magazine management'
  },
  {
    id: 'explosives-training',
    title: 'Explosives Training & Certification',
    shortDescription: 'Training programs for personnel involved in explosives handling.',
    fullDescription: 'Training programs for personnel involved in explosives handling, focused on safety, compliance, and operational competence.',
    details: [
      'Safety training',
      'Certification programs'
    ],
    process: 'We offer curriculum-based learning paired with rigorous field assessments to certify the next generation of blasters.',
    safety: 'Focus on hazard identification and emergency response procedures is integrated into every training module.',
    icon: 'GraduationCap',
    heroPlaceholder: 'Service placeholder: classroom and field training session, landscape',
    keywords: 'blaster certification, explosives safety training, industrial blasting course, hazardous material training'
  },
  {
    id: 'industrial-plant',
    title: 'Industrial Plant & Process Services',
    shortDescription: 'Design and operation of plants related to mining and explosive production.',
    fullDescription: 'Design, implementation, commissioning, and operation of industrial plants and manufacturing processes related to mining and explosive production.',
    details: [
      'Plant design',
      'Process implementation'
    ],
    process: 'From initial CAD design to final commissioning, our engineers ensure every plant is optimized for throughput and safety.',
    safety: 'All plant designs include integrated automated safety shutoffs and secondary containment systems.',
    icon: 'Pickaxe',
    heroPlaceholder: 'Service placeholder: industrial plant complex, landscape',
    keywords: 'mining plant design, industrial processing plant, explosives manufacturing plant, chemical process engineering'
  },
  {
    id: 'mining-infrastructure',
    title: 'Mining Infrastructure & Equipment Rental',
    shortDescription: 'Development of infrastructure and rental of specialized mining equipment.',
    fullDescription: 'Development of mining infrastructure, construction of explosive magazines, and rental of specialized mining equipment.',
    details: [
      'Infrastructure works',
      'Equipment rental'
    ],
    process: 'We offer flexible lease terms for high-performance drill rigs and construction machinery, supported by our 24/7 maintenance teams.',
    safety: 'Equipment is regularly audited and certified to meet modern safety features including ROPS/FOPS protection.',
    icon: 'Target',
    heroPlaceholder: 'Service placeholder: heavy mining equipment on site, landscape',
    keywords: 'mining equipment rental, heavy machinery leasing, drill rig rental, mining infrastructure construction'
  },
  {
    id: 'mining-quarry',
    title: 'Mining & Quarry Operations',
    shortDescription: 'Operations involving gold, diamonds, and other natural minerals.',
    fullDescription: 'Mining and quarrying operations involving gold, diamonds, and other natural minerals, including exploration and site development.',
    details: [
      'Gold mining',
      'Quarrying operations'
    ],
    process: 'We manage full-cycle operations from resource estimation and site clearing to extraction and reclamation.',
    safety: 'Site-wide risk management frameworks are established for all deep-pit and underground operations.',
    icon: 'Pickaxe',
    heroPlaceholder: 'Service placeholder: open-pit mining operation, landscape',
    keywords: 'gold mining operations, open-pit quarrying, mineral exploration Liberia, aggregate production'
  },
  {
    id: 'mining-rights',
    title: 'Mining Rights & Project Development',
    shortDescription: 'Acquisition and financing of mining properties and rights.',
    fullDescription: 'Acquisition, financing, operation, and maintenance of mining properties and mining rights.',
    details: [
      'Rights acquisition',
      'Project development'
    ],
    process: 'Our legal and financial teams navigate the complexities of mineral law and project financing to unlock resource value.',
    safety: 'Regulatory compliance is the cornerstone of our rights acquisition process.',
    icon: 'Shield',
    heroPlaceholder: 'Service placeholder: land surveying and project planning, landscape',
    keywords: 'mining rights acquisition, mineral project development, mining investment Liberia, project financing mining'
  },
  {
    id: 'international-representation',
    title: 'Agency & International Representation',
    shortDescription: 'Representation for international explosive manufacturing companies.',
    fullDescription: 'Acting as authorized agents and representatives for international explosive manufacturing companies, including product distribution and technical support.',
    details: [
      'Manufacturer representation',
      'Product support'
    ],
    process: 'We bridge the gap between global manufacturers and local projects, providing localized technical support and supply chain stability.',
    safety: 'We only represent manufacturers who adhere to international quality and safety certifications.',
    icon: 'Users',
    heroPlaceholder: 'Service placeholder: international business delegation, landscape',
    keywords: 'explosives agent, mining manufacturer representative, international trade mining, technical support agency'
  },
  {
    id: 'contract-bidding',
    title: 'Contract Bidding & Technical Representation',
    shortDescription: 'Technical representation for contractors and engineers.',
    fullDescription: 'Participation in bids and acting as technical representatives for contractors, engineers, and builders during project execution.',
    details: [
      'Bid participation',
      'Technical coordination'
    ],
    process: 'We provide the technical expertise required to win complex tenders and ensure engineering requirements are met during execution.',
    safety: 'Technical representation ensures that safety specifications in contracts are fully implemented on-site.',
    icon: 'Award',
    heroPlaceholder: 'Service placeholder: technical meeting or bid presentation, landscape',
    keywords: 'mining contract bidding, technical tender representation, engineering consulting mining, contract management mining'
  }
];

export const PROJECTS: Project[] = [
  { id: '1', title: 'Grand Ridge Blasting', category: 'Drill & Blast', placeholder: 'Project placeholder: mining site, landscape' },
  { id: '2', title: 'Deep Core Quarry Site', category: 'Quarrying', placeholder: 'Project placeholder: mining site, landscape' },
  { id: '3', title: 'Infra Expansion Phase II', category: 'Infrastructure', placeholder: 'Project placeholder: blasting site, landscape' },
  { id: '4', title: 'Northern Mineral Survey', category: 'Project Development', placeholder: 'Project placeholder: mining site, landscape' },
  { id: '5', title: 'Secure Magazine Construction', category: 'Infrastructure', placeholder: 'Project placeholder: blasting site, landscape' },
  { id: '6', title: 'Western Pit Operation', category: 'Mining', placeholder: 'Project placeholder: mining site, landscape' },
  { id: '7', title: 'Coastal Tunnel Project', category: 'Civil Engineering', placeholder: 'Project placeholder: blasting site, landscape' },
  { id: '8', title: 'Resource Hub Alpha', category: 'Logistics', placeholder: 'Project placeholder: mining site, landscape' },
  { id: '9', title: 'Training Ground Sierra', category: 'Training', placeholder: 'Project placeholder: blasting site, landscape' }
];

export const TEAM: TeamMember[] = [
  { id: '1', name: 'Noble Tay', role: 'Chief Executive Officer', placeholder: 'Team photo placeholder: professional headshot, neutral background' },
  { id: '2', name: 'Sarah Miller', role: 'Operations Director', placeholder: 'Team photo placeholder: professional headshot, neutral background' },
  { id: '3', name: 'Robert Chen', role: 'Safety Compliance Lead', placeholder: 'Team photo placeholder: professional headshot, neutral background' },
  { id: '4', name: 'Elena Rodriguez', role: 'Technical Training Manager', placeholder: 'Team photo placeholder: professional headshot, neutral background' }
];

export const TESTIMONIALS = [
  {
    name: 'Mr Jeremiah MacArthur',
    role: 'Director',
    quote: 'Noble Service Inc transformed our blasting efficiency. Their precision and safety standards are unmatched in the region.',
    rating: 5,
    placeholder: 'Testimonial photo placeholder: client headshot, circular'
  },
  {
    name: 'Mr Jerry Kollie',
    role: 'Director',
    quote: 'The explosives training provided by Noble has significantly upskilled our on-site team. Highly recommended.',
    rating: 5,
    placeholder: 'Testimonial photo placeholder: client headshot, circular'
  }
];

export const CONSUMABLES = [
  { title: 'Drill Bits', label: 'Product placeholder: mining consumable close-up, square' },
  { title: 'Survey Paint', label: 'Product placeholder: marking paint / spray, square' },
  { title: 'Marking Tape', label: 'Product placeholder: marking tape, square' },
  { title: 'Initiation Accessories', label: 'Product placeholder: mining consumable close-up, square' }
];

export const VALUE_BLOCKS = [
  { icon: 'Shield', title: 'Safety First', text: 'Uncompromising commitment to on-site safety and regulatory compliance.' },
  { icon: 'Target', title: 'Precision Driven', text: 'Utilizing advanced technology for maximum accuracy in every blast.' },
  { icon: 'Award', title: 'Industry Experts', text: 'Over two decades of experience in complex mining environments.' },
  { icon: 'Users', title: 'Client Centric', text: 'Tailored solutions designed to meet the unique goals of your project.' }
];
