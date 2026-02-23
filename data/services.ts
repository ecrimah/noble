
import { Service } from './types.ts';

export const SERVICES: Service[] = [
  {
    id: 'drill-blast',
    title: 'Drill & Blast Management',
    shortDescription: 'Precision engineering and management for large-scale mining operations.',
    fullDescription: 'We provide end-to-end drill and blast solutions tailored to specific geological conditions, ensuring maximum yield and fragmentation quality.',
    details: [
      'Site analysis and blast pattern design',
      'Electronic and non-electric initiation systems',
      'Vibration and noise monitoring',
      'Fragmentation analysis and optimization'
    ],
    process: 'Our process begins with detailed site surveys, followed by advanced blast modeling to minimize environmental impact while maximizing productivity.',
    safety: 'Safety is paramount; we adhere to the strictest international standards for explosive handling and exclusion zone management.',
    icon: 'Drill',
    heroPlaceholder: 'Service hero: drill and blast site'
  },
  {
    id: 'equipment-rental',
    title: 'Equipment Rental',
    shortDescription: 'Heavy-duty industrial machinery for every mining and drilling need.',
    fullDescription: 'Access a fleet of high-performance drills and support machinery without the capital intensive overhead of ownership.',
    details: [
      'Top-hammer and DTH drill rigs',
      'Maintenance and repair services included',
      'Flexible short and long-term lease options',
      'Operator training and support'
    ],
    process: 'Equipment is regularly inspected and certified. We offer rapid mobilization to sites across the region.',
    safety: 'All machinery is equipped with modern safety features including fire suppression and rollover protection.',
    icon: 'Pickaxe',
    heroPlaceholder: 'Service hero: heavy equipment'
  },
  {
    id: 'consumables',
    title: 'Consumable Supply',
    shortDescription: 'High-quality drilling bits, hammers, and industrial consumables.',
    fullDescription: 'Sourcing and logistics for essential drilling consumables to keep your operations running 24/7.',
    details: [
      'Drill bits and steel supply',
      'High-grade blasting agents',
      'Custom tooling solutions',
      'Inventory management services'
    ],
    process: 'We partner with global manufacturers to provide tested and reliable consumables that withstand harsh mining environments.',
    safety: 'Strict hazardous material storage and transport protocols are maintained for all explosive consumables.',
    icon: 'Package',
    heroPlaceholder: 'Service hero: industrial supply'
  },
  {
    id: 'training',
    title: 'Training Programs',
    shortDescription: 'Professional development for the next generation of mining experts.',
    fullDescription: 'Comprehensive training for operators, blasters, and safety officers in modern mining techniques.',
    details: [
      'Blaster certification prep',
      'Equipment operation training',
      'Safety management systems',
      'Technical workshop series'
    ],
    process: 'Classroom learning paired with supervised on-site practical training to ensure real-world readiness.',
    safety: 'Focus on hazard identification and emergency response procedures is integrated into every training module.',
    icon: 'GraduationCap',
    heroPlaceholder: 'Service hero: technical workshop'
  }
];
