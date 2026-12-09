export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconKey:
    | 'diagnostics'
    | 'repair'
    | 'overhaul'
    | 'servicing'
    | 'tcu'
    | 'atf'
    | 'fault'
    | 'performance';
  whatsappMessage: string;
  highlight?: string;
}

export interface ProblemItem {
  id: string;
  title: string;
  description: string;
  severityLabel: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'specialist' | 'diagnosis' | 'workmanship' | 'communication' | 'modern' | 'location';
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Gearbox Repairs'
    | 'Gearbox Overhauls'
    | 'Diagnostics'
    | 'Transmission Components'
    | 'Workshop'
    | 'Vehicles Under Service';
  image: string;
  alt: string;
  caption: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  vehicle: string;
  quote: string;
}

/**
 * Central configuration file for Automatic Gearbox Repair Master Clinic.
 * Update phone numbers, WhatsApp messages, location, Google Maps URLs,
 * social links, opening hours, services, gallery items, or SEO details here.
 */
export const siteConfig = {
  business: {
    name: 'Automatic Gearbox Repair Master Clinic',
    shortName: 'Master Clinic',
    tagline: 'Diagnose • Repair • Restore',
    heroTagline: 'Diagnose. Repair. Restore.',
    secondaryTagline: 'Smooth Drive, Every Time!',
    trustStatement: 'Automatic Transmission Specialists | Professional Service | Reliable Solutions',
    locationFull: 'Be Energy Petrol Station in Racecourse, along Ngong Road, Nairobi, Kenya',
    locationShort: 'Be Energy Petrol Station, Racecourse, along Ngong Road, Nairobi',
    locationBadge: 'Racecourse, Ngong Road, Nairobi',
    logoImage: '/images/brand-logo.jpg',
    logoAlt: 'Automatic Gearbox Repair Master Clinic official logo — Diagnose, Repair, Restore',
    primaryPhoneDisplay: '+254 704 358 226',
    primaryPhoneE164: '+254704358226',
    primaryWhatsAppDigits: '254704358226',
    secondaryPhoneDisplay: '+254 752 086 603',
    secondaryPhoneE164: '+254752086603',
    // Leave empty until real opening hours or email are ready to publish.
    openingHours: '',
    email: '',
    copyrightYear: '2026',
  },

  maps: {
    // Replace embedUrl or directionsUrl with your exact Google Maps Place link when ready.
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Be+Energy+Petrol+Station+Racecourse+Ngong+Road+Nairobi+Kenya',
    embedUrl:
      'https://maps.google.com/maps?q=Be%20Energy%20Racecourse%20Ngong%20Road%20Nairobi%20Kenya&t=&z=15&ie=UTF8&iwloc=&output=embed',
    embedTitle: 'Automatic Gearbox Repair Master Clinic — Be Energy Petrol Station, Racecourse, Ngong Road, Nairobi',
  },

  social: {
    facebookUrl: 'https://www.facebook.com/share/1AAyCQCVLw/?mibextid=wwXIfr',
    instagramUrl:
      'https://www.instagram.com/automaticgearbox.repairmaster?hvrq=NnlyMnZxMXhqaHNm&utm_source=qr',
  },

  whatsappMessages: {
    general:
      "Hello Automatic Gearbox Repair Master Clinic, I would like to enquire about my vehicle's automatic gearbox. I would like to get more information about diagnosis and repair.",
    diagnosis: 'Hello, I would like to book an automatic gearbox diagnosis.',
    repair: 'Hello, I would like to enquire about gearbox repair for my vehicle.',
    quote: 'Hello, I would like to request a quotation for my gearbox problem.',
    specialist:
      'Hello Automatic Gearbox Repair Master Clinic, I would like to talk to a specialist about my vehicle’s automatic transmission.',
    vehicleCheck:
      'Hello, I would like to check if you handle automatic transmission service for my vehicle. Here are my vehicle details:',
  },

  navigation: [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SERVICES', href: '#services' },
    { label: 'PROBLEMS', href: '#problems' },
    { label: 'OUR PROCESS', href: '#process' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'FAQ', href: '#faq' },
    { label: 'CONTACT', href: '#contact' },
  ],

  quickTrustBar: [
    {
      id: 'specialists',
      title: 'Automatic Gearbox Specialists',
      subtitle: 'Focused transmission expertise',
      icon: 'gear',
    },
    {
      id: 'diagnostics',
      title: 'Professional Diagnostics',
      subtitle: 'Systematic fault isolation',
      icon: 'search',
    },
    {
      id: 'overhaul',
      title: 'Repair & Overhaul',
      subtitle: 'Component & rebuild solutions',
      icon: 'wrench',
    },
    {
      id: 'makes',
      title: 'All Makes & Models',
      subtitle: 'Wide automatic vehicle coverage',
      icon: 'car',
    },
  ] as const,

  about: {
    eyebrow: 'ABOUT THE CLINIC',
    heading: 'YOUR AUTOMATIC TRANSMISSION SPECIALISTS',
    paragraphs: [
      'At Automatic Gearbox Repair Master Clinic, we specialize in diagnosing, servicing, repairing and restoring automatic transmissions. Our approach focuses on identifying the actual cause of a gearbox problem before recommending the appropriate repair.',
      "We understand that transmission problems can be stressful and expensive when handled incorrectly. That's why we focus on proper diagnosis, careful workmanship and clear communication with our customers.",
      'Whether your vehicle is experiencing delayed shifting, gear slipping, jerking, unusual noises or transmission warning lights, our team can help assess the problem and recommend the right next step.',
    ],
    image: '/images/gearbox-overhaul.jpg',
    imageAlt: 'Automatic transmission planetary gearset and components on inspection bench at Master Clinic Nairobi',
  },

  services: [
    {
      id: 'diagnostics',
      title: 'Automatic Gearbox Diagnostics',
      description:
        'Computer diagnostics and systematic inspection to identify transmission faults and symptoms.',
      iconKey: 'diagnostics',
      highlight: 'Fault Isolation',
      whatsappMessage:
        'Hello, I would like to book an automatic gearbox diagnosis for my vehicle.',
    },
    {
      id: 'repair',
      title: 'Gearbox Repair',
      description:
        'Repair of automatic transmission faults and damaged components where repair is appropriate.',
      iconKey: 'repair',
      highlight: 'Targeted Repair',
      whatsappMessage:
        'Hello, I would like to enquire about automatic gearbox repair for my vehicle.',
    },
    {
      id: 'overhaul',
      title: 'Gearbox Overhaul',
      description:
        'Detailed inspection, dismantling, cleaning, component inspection and rebuilding of automatic transmissions.',
      iconKey: 'overhaul',
      highlight: 'Complete Rebuild',
      whatsappMessage:
        'Hello, I would like to enquire about an automatic gearbox overhaul and inspection.',
    },
    {
      id: 'servicing',
      title: 'Automatic Transmission Servicing',
      description:
        'Transmission fluid service, inspection and maintenance designed to help maintain proper transmission operation.',
      iconKey: 'servicing',
      highlight: 'Preventive Care',
      whatsappMessage:
        'Hello, I would like to enquire about automatic transmission servicing for my vehicle.',
    },
    {
      id: 'tcu',
      title: 'TCU & Electronic Repairs',
      description:
        'Diagnosis of transmission control systems, sensors, solenoids and related electronic faults.',
      iconKey: 'tcu',
      highlight: 'Control Systems',
      whatsappMessage:
        'Hello, I would like to enquire about TCU and automatic gearbox electronic fault diagnosis.',
    },
    {
      id: 'atf',
      title: 'Gearbox Oil / ATF Service',
      description:
        'Inspection and replacement of automatic transmission fluid where applicable.',
      iconKey: 'atf',
      highlight: 'Fluid Service',
      whatsappMessage:
        'Hello, I would like to enquire about gearbox oil / ATF inspection and service.',
    },
    {
      id: 'fault-diagnosis',
      title: 'Transmission Fault Diagnosis',
      description:
        'Investigation of symptoms such as slipping, delayed engagement, hard shifting and abnormal transmission behavior.',
      iconKey: 'fault',
      highlight: 'Symptom Analysis',
      whatsappMessage:
        'Hello, my vehicle is showing transmission symptoms and I would like a transmission fault diagnosis.',
    },
    {
      id: 'performance',
      title: 'Performance & Shift Optimization',
      description:
        'Diagnosis and correction of transmission-related issues affecting shifting performance.',
      iconKey: 'performance',
      highlight: 'Shift Precision',
      whatsappMessage:
        'Hello, I would like to enquire about diagnosing and improving my automatic gearbox shifting performance.',
    },
  ] as ServiceItem[],

  problems: [
    {
      id: 'slipping',
      title: 'Gear Slipping',
      severityLabel: 'Drive & Clutch Symptom',
      description:
        'If the engine revs increase without the expected acceleration, the transmission may be experiencing a slipping-related problem that requires proper diagnosis.',
    },
    {
      id: 'delayed-engagement',
      title: 'Delayed Gear Engagement',
      severityLabel: 'Hydraulic / Response',
      description:
        'A noticeable pause before the vehicle moves after shifting into Drive or Reverse can indicate fluid pressure, valve body, or internal seal issues.',
    },
    {
      id: 'hard-shifting',
      title: 'Hard or Jerky Shifting',
      severityLabel: 'Shift Quality Fault',
      description:
        'Thuds, jolts, or harsh transitions between gears often point to hydraulic control, solenoid, sensor, or mechanical wear that needs inspection.',
    },
    {
      id: 'warning-light',
      title: 'Transmission Warning Light',
      severityLabel: 'TCU / OBD Alert',
      description:
        'A gearbox or engine warning indicator means the vehicle control module has recorded a fault condition that should be scanned promptly.',
    },
    {
      id: 'strange-noises',
      title: 'Strange Gearbox Noises',
      severityLabel: 'Mechanical Alert',
      description:
        'Whining, humming, clunking, or grinding sounds during shifting or cruising signal bearing, pump, or gearset issues requiring attention.',
    },
    {
      id: 'refusing-gears',
      title: 'Vehicle Refusing to Select Certain Gears',
      severityLabel: 'Limp Mode / Gear Lock',
      description:
        'Getting stuck in one gear or failing to upshift or engage Reverse may indicate electronic limp mode, solenoid failure, or internal mechanical faults.',
    },
    {
      id: 'vibration',
      title: 'Shaking or Vibration During Gear Changes',
      severityLabel: 'Torque / Drivetrain',
      description:
        'Shuddering or vibration during shift points or acceleration can relate to torque converter lock-up, fluid degradation, or drivetrain wear.',
    },
    {
      id: 'fluid-leak',
      title: 'Transmission Fluid Leakage',
      severityLabel: 'Seal / Cooler Loss',
      description:
        'Red, brown, or dark fluid spots beneath the vehicle can quickly lower operating pressure and lead to severe internal transmission damage.',
    },
    {
      id: 'poor-acceleration',
      title: 'Poor Acceleration',
      severityLabel: 'Power Transfer Loss',
      description:
        'Sluggish response despite normal engine RPM can happen when the gearbox is failing to transfer torque efficiently or is locked in a higher gear.',
    },
    {
      id: 'overheating',
      title: 'Gearbox Overheating',
      severityLabel: 'Thermal Stress',
      description:
        'Burning fluid smell or overheating alerts—especially in Nairobi traffic—accelerates clutch and seal wear and requires immediate inspection.',
    },
  ] as ProblemItem[],

  educational: {
    eyebrow: 'ENGINEERING APPROACH',
    heading: 'WHY PROPER GEARBOX DIAGNOSIS MATTERS',
    leadCopy:
      'Automatic transmission problems can originate from mechanical components, hydraulic systems, transmission fluid, solenoids, sensors, wiring, electronic control systems or other related components. Proper diagnosis helps determine where the fault is coming from before repair decisions are made.',
    supportingCopy:
      'Replacing parts by guesswork or performing an unnecessary rebuild without testing can lead to avoidable expense and recurring faults. A structured diagnostic assessment protects both your vehicle and your budget.',
    pillars: [
      {
        title: 'Mechanical & Hydraulic',
        detail: 'Clutch packs, planetary gearsets, torque converter, oil pump & valve body.',
      },
      {
        title: 'Fluid & Thermal Condition',
        detail: 'ATF condition, pressure behavior, contamination & cooling efficiency.',
      },
      {
        title: 'Electronic & TCU Control',
        detail: 'TCU fault codes, speed sensors, shift solenoids & wiring integrity.',
      },
    ],
  },

  process: [
    {
      stepNumber: '01',
      title: 'Vehicle Assessment',
      description: "We listen to the customer's symptoms and inspect the vehicle.",
    },
    {
      stepNumber: '02',
      title: 'Computer Diagnostics',
      description:
        'Where applicable, we scan the vehicle and examine available transmission fault information.',
    },
    {
      stepNumber: '03',
      title: 'Detailed Inspection',
      description: 'We investigate the suspected source of the problem.',
    },
    {
      stepNumber: '04',
      title: 'Repair Recommendation',
      description: 'We explain the findings and recommend the appropriate repair or service.',
    },
    {
      stepNumber: '05',
      title: 'Repair / Overhaul',
      description: 'The required work is carried out professionally.',
    },
    {
      stepNumber: '06',
      title: 'Testing',
      description: "The vehicle is tested to verify the transmission's operation after repair.",
    },
  ] as ProcessStep[],

  whyChooseUs: [
    {
      id: 'specialist-focus',
      title: 'Specialist Focus',
      description: 'We focus specifically on automatic gearbox and transmission-related problems.',
      iconKey: 'specialist',
    },
    {
      id: 'proper-diagnosis',
      title: 'Proper Diagnosis',
      description: 'We aim to identify the underlying problem before recommending repairs.',
      iconKey: 'diagnosis',
    },
    {
      id: 'professional-workmanship',
      title: 'Professional Workmanship',
      description: 'Every repair requires careful inspection and attention to detail.',
      iconKey: 'workmanship',
    },
    {
      id: 'clear-communication',
      title: 'Clear Communication',
      description: 'We explain the problem and recommended solution to the customer.',
      iconKey: 'communication',
    },
    {
      id: 'modern-diagnostics',
      title: 'Modern Diagnostic Approach',
      description: 'Use appropriate diagnostic tools and systematic troubleshooting.',
      iconKey: 'modern',
    },
    {
      id: 'convenient-location',
      title: 'Convenient Location',
      description: 'Located at Be Energy Petrol Station in Racecourse along Ngong Road, Nairobi.',
      iconKey: 'location',
    },
  ] as WhyChooseItem[],

  vehicleMakes: [
    'Toyota',
    'Nissan',
    'Subaru',
    'Mazda',
    'Honda',
    'Mercedes-Benz',
    'BMW',
    'Audi',
    'Volkswagen',
    'Volvo',
    'Mitsubishi',
    'Isuzu',
    'Hyundai',
    'Kia',
  ],

  galleryCategories: [
    'All',
    'Gearbox Repairs',
    'Gearbox Overhauls',
    'Diagnostics',
    'Transmission Components',
    'Workshop',
    'Vehicles Under Service',
  ] as const,

  galleryItems: [
    {
      id: 'gal-workshop',
      title: 'Transmission Specialist Bay',
      category: 'Workshop',
      image: '/images/hero-workshop.jpg',
      alt: 'Automatic Gearbox Repair Master Clinic workshop bay with SUV and gearbox workbench',
      caption: 'Dedicated automatic transmission inspection and repair bay at Racecourse, Ngong Road.',
    },
    {
      id: 'gal-overhaul',
      title: 'Automatic Gearbox Overhaul Bench',
      category: 'Gearbox Overhauls',
      image: '/images/gearbox-overhaul.jpg',
      alt: 'Dismantled automatic transmission planetary gearset, torque converter and aluminum casing',
      caption: 'Full dismantling, cleaning, and precision inspection of internal gearsets and torque converter.',
    },
    {
      id: 'gal-diagnostics',
      title: 'Computer & TCU Diagnostics',
      category: 'Diagnostics',
      image: '/images/diagnostics-tcu.jpg',
      alt: 'Technician performing computer OBD and TCU transmission telemetry diagnostics',
      caption: 'Electronic control unit scanning, live sensor data analysis, and solenoid circuit checks.',
    },
    {
      id: 'gal-components',
      title: 'Valve Body & Solenoid Assembly',
      category: 'Transmission Components',
      image: '/images/transmission-components.jpg',
      alt: 'Precision automatic transmission valve body, solenoids, and helical steel gear assembly',
      caption: 'Detailed inspection of hydraulic valve bodies, shift solenoids, and machined gear assemblies.',
    },
    {
      id: 'gal-atf',
      title: 'ATF & Gearbox Servicing',
      category: 'Gearbox Repairs',
      image: '/images/atf-service.jpg',
      alt: 'Automatic transmission fluid servicing equipment beside raised SUV in workshop',
      caption: 'Controlled automatic transmission fluid inspection, pressure monitoring, and servicing.',
    },
    {
      id: 'gal-vehicle-service',
      title: 'Undercarriage Transmission Inspection',
      category: 'Vehicles Under Service',
      image: '/images/vehicle-service.jpg',
      alt: 'Sedan raised on hydraulic lift for automatic transmission inspection and repair',
      caption: 'Raised bay inspection for transmission fluid leaks, mounts, wiring harnesses, and drivetrain checks.',
    },
  ] as GalleryItem[],

  testimonials: {
    showComingSoon: true,
    items: [] as TestimonialItem[],
  },

  faqs: [
    {
      id: 'faq-signs',
      question: 'What are the common signs of an automatic gearbox problem?',
      answer:
        'Common signs include gear slipping (engine revs rising without matching acceleration), delayed engagement when shifting into Drive or Reverse, hard or jerky gear changes, transmission warning lights, unusual whining or clunking noises, shaking during gear shifts, fluid leaks, and gearbox overheating.',
    },
    {
      id: 'faq-repair-or-service',
      question: 'How do I know if my gearbox needs repair or servicing?',
      answer:
        'It is not always possible to tell from symptoms alone whether a transmission needs fluid servicing, an electronic/solenoid repair, or internal mechanical work. Proper computer diagnostics and physical inspection help identify the actual cause before recommending the right action.',
    },
    {
      id: 'faq-diagnose',
      question: 'Can you diagnose automatic transmission problems?',
      answer:
        'Yes. Automatic gearbox diagnostics is the foundation of our work. We combine customer symptom assessment, computer scanning where applicable, fluid checks, and systematic mechanical and electronic inspection to locate the source of the fault.',
    },
    {
      id: 'faq-tcu',
      question: 'Do you repair gearbox electronics and TCU-related problems?',
      answer:
        'Yes. We diagnose Transmission Control Unit (TCU) faults, speed and pressure sensors, shift solenoids, wiring issues, and related electronic control problems that affect automatic gear shifting.',
    },
    {
      id: 'faq-overhaul',
      question: 'Do you handle gearbox overhauls?',
      answer:
        'Yes. Where a transmission requires internal rebuilding, we carry out detailed dismantling, cleaning, component wear inspection, replacement of worn parts, and reassembly followed by road and operational testing.',
    },
    {
      id: 'faq-cost',
      question: 'How much does gearbox repair cost?',
      answer:
        'Repair costs depend on the vehicle, transmission type, fault and parts required. We recommend proper diagnosis before providing a final repair quotation.',
    },
    {
      id: 'faq-booking',
      question: 'Do I need to book before visiting?',
      answer:
        'Customers can contact us through WhatsApp or phone before visiting so we can understand the issue and guide you appropriately.',
    },
    {
      id: 'faq-vehicles',
      question: 'Which vehicles do you service?',
      answer:
        'We service automatic transmissions across a wide range of vehicle makes and models. Contact us with your vehicle details so we can advise you.',
    },
  ] as FaqItem[],

  gearboxTypes: [
    'Not Sure / Need Inspection',
    'Conventional Automatic (AT / Steptronic / Tiptronic)',
    'CVT (Continuously Variable Transmission)',
    'DCT / DSG (Dual-Clutch Transmission)',
    'AMT / Automated Manual',
    'Hybrid Automatic Transmission',
  ],
} as const;

export function buildWhatsAppUrl(message: string, digits = siteConfig.business.primaryWhatsAppDigits): string {
  const cleanDigits = digits.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
