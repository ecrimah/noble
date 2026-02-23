// Image mapping configuration
// Maps placeholder labels to actual image file paths
// Images are now in public/images/ directory

// Public image paths (Next.js requires paths starting with /)
export const IMAGE_MAPPING: Record<string, string> = {
  // Homepage Hero (Drill & Blast) - Image 1
  'Hero placeholder: drilling and blasting operation, landscape': '/images/1.jpg',

  // Homepage Secondary Hero (Mining / Quarry Overview) - Image 2
  'Company overview placeholder: mining operation, landscape': '/images/2.jpg',

  // About Us - Team / Expertise Supporting Image - Image 3
  'Team photo placeholder: professional headshot, neutral background': '/images/3.jpg',

  // Drill & Blast Management - Image 4
  'Service hero: drill and blast site': '/images/4.jpg',
  'Service hero placeholder: drilling and blasting operation, landscape': '/images/4.jpg',

  // Supporting images - Images 5, 6, 7 (handled by context)
  'Supporting placeholder: equipment in use, landscape': '/images/5.jpg',
  'Technical diagram placeholder, landscape': '/images/6.jpg',

  // Explosives Supply & Handling - Images 8, 9
  'Service placeholder: explosives storage facility, landscape': '/images/8.jpg',

  // Explosives Training & Supervision - Image 10
  'Service placeholder: classroom and field training session, landscape': '/images/10.jpg',
  'Service hero: technical workshop': '/images/10.jpg',

  // Mining & Quarry Operations - Images 11, 12
  'Service placeholder: open-pit mining operation, landscape': '/images/11.jpg',

  // Contract Bidding & Technical Representation - 0001.png
  'Service placeholder: technical meeting or bid presentation, landscape': '/images/0001.png',

  // Industrial Plant & Process Services - 0002.png
  'Service placeholder: industrial plant complex, landscape': '/images/0002.png',

  // Mining Rights & Project Development - 0003.png
  'Service placeholder: land surveying and project planning, landscape': '/images/0003.png',

  // Agency & International Representation - 0004.png
  'Service placeholder: international business delegation, landscape': '/images/0004.png',

  // Consumables - spec files for all consumables
  'Product placeholder: marking tape, square': '/images/spec-2.jpg',
  'Product placeholder: marking paint / spray, square': '/images/spec-3.webp',

  // CEO Portrait
  'CEO photo placeholder: professional portrait, vertical': '/images/ceo.jpeg',
};

// Image arrays for context-based mapping
const drillBlastProcessImages = ['/images/5.jpg', '/images/6.jpg', '/images/7.jpg'];
const projectImages = [
  '/images/IMG-20221027-WA0009.jpg',
  '/images/6.jpg',
  '/images/7.jpg',
  '/images/17.jpg',
  '/images/1.jpg',
  '/images/2.jpg',
  '/images/bg-3.jpg',
  '/images/bg-6.jpg',
  '/images/IMG-20221027-WA0019.jpg',
];

// Specific mappings for multiple instances (by context)
export const getImageForLabel = (label: string, context?: string, index?: number): string | null => {
  // Context-specific mappings (check these first before fallback to IMAGE_MAPPING)
  if (context === 'consumables') {
    // Marking Tape (index 2) - spec-2.jpg
    if (label.includes('marking tape')) {
      return '/images/spec-2.jpg';
    }
    // Survey Paint (index 1) - spec-3.webp
    if (label.includes('paint') || label.includes('spray')) {
      return '/images/spec-3.webp';
    }
    // Drill Bits (index 0) - spec-1.jpeg
    if (index === 0) {
      return '/images/spec-1.jpeg';
    }
    // Initiation Accessories (index 3) - spec-4.jpeg
    if (index === 3) {
      return '/images/spec-4.jpeg';
    }
  }

  if (context === 'testimonials') {
    // Testimonial Avatar 1 - jeremiah.jpg
    if (index === 0) {
      return '/images/jeremiah.jpg';
    }
    // Testimonial Avatar 2 - jerry.jpg
    if (index === 1) {
      return '/images/jerry.jpg';
    }
  }

  if (context === 'drill-blast-process') {
    // Supporting Process Images 5, 6, 7
    if (index !== undefined && index < drillBlastProcessImages.length) {
      return drillBlastProcessImages[index];
    }
  }

  if (context === 'explosives-supply') {
    // Logistics / Truck / Handling - Image 8
    if (index === 0 || label.includes('Logistics') || label.includes('Truck') || label.includes('Handling')) {
      return '/images/8.jpg';
    }
    // Preparation / Cords / Detonators - Image 9
    if (index === 1 || label.includes('Preparation') || label.includes('Cords') || label.includes('Detonators')) {
      return '/images/9.jpg';
    }
  }

  if (context === 'projects') {
    // Gallery Images
    if (index !== undefined && index < projectImages.length) {
      return projectImages[index];
    }
  }

  if (context === 'mining-quarry') {
    // Supporting Operations Image - Image 12
    if (index === 1 || label.includes('Supporting')) {
      return '/images/12.jpg';
    }
  }

  if (context === 'team') {
    if (index === 0) {
      return '/images/1.jpg'; // Image 1 for first team member
    }
    if (index === 1) {
      return '/images/5.jpg'; // Image 5 for second team member
    }
    if (index === 2) {
      return '/images/IMG-20221027-WA0006.jpg'; // IMG-20221027-WA0006 for third team member
    }
    if (index === 3) {
      return '/images/3.jpg'; // Image 3 for fourth team member
    }
  }

  // Service-specific mappings based on service ID
  if (context === 'drill-blast') {
    // Service Hero - Image 4
    if (label.includes('drill and blast') || label.includes('drill-blast')) {
      return '/images/4.jpg';
    }
  }

  if (context === 'training' || context === 'explosives-training') {
    // Training Image - Image 10
    if (label.includes('training') || label.includes('workshop')) {
      return '/images/10.jpg';
    }
  }

  if (context === 'explosives-supply') {
    // Explosives Supply hero uses Image 8 (logistics/handling)
    if (label.includes('explosives') || label.includes('storage')) {
      return '/images/8.jpg';
    }
  }

  if (context === 'mining-quarry' || context === 'mining-infrastructure') {
    // Mining & Quarry Operations - Image 11
    if (label.includes('mining') || label.includes('quarry') || label.includes('open-pit')) {
      return '/images/11.jpg';
    }
  }

  // Fallback to direct mapping if no context match
  if (IMAGE_MAPPING[label]) {
    return IMAGE_MAPPING[label];
  }

  return null;
};

export const LOGO_IMAGE = '/orig.png?v=2';
