export interface NavItem {
  id: string;
  label: string;
  isCurrentPage?: boolean;
  targetId?: string;
}

export type GalleryCategory =
  | 'HARDWARE'
  | 'SOFTWARE'
  | 'IOT'
  | 'ROBOTICS'
  | 'CREATIVE STUDIO';

export interface GalleryMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  title: string;
  category: GalleryCategory;
  caption: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', isCurrentPage: true },
  { id: 'about', label: 'About', isCurrentPage: true },
  { id: 'experience', label: 'Experience', isCurrentPage: true },
  { id: 'skills', label: 'Skills', isCurrentPage: true },
  { id: 'projects', label: 'Projects', isCurrentPage: true },
  { id: 'contact', label: 'Contact', isCurrentPage: true, targetId: 'contact' },
];

export const HERO_TITLES: string[] = [
  'Full Stack Developer',
  'UI/UX Designer',
  'Hardware Developer',
  'IoT Developer',
  'Creative Technologist',
];

export const HIGHLIGHT_BADGES = [
  { label: 'AI & Data Science Student', iconKey: 'brain' },
  { label: 'AWS Student Builder', iconKey: 'cloud' },
  { label: 'Product Developer', iconKey: 'layers' },
  { label: 'IoT & Hardware Enthusiast', iconKey: 'cpu' },
  { label: 'Creative Content Creator', iconKey: 'film' },
] as const;

export const TECH_STACK = [
  { name: 'Python', iconKey: 'code' },
  { name: 'JavaScript', iconKey: 'braces' },
  { name: 'React', iconKey: 'atom' },
  { name: 'HTML', iconKey: 'fileCode' },
  { name: 'CSS', iconKey: 'palette' },
  { name: 'Flask', iconKey: 'server' },
  { name: 'Linux', iconKey: 'terminal' },
  { name: 'Git', iconKey: 'gitBranch' },
  { name: 'GitHub', iconKey: 'github' },
  { name: 'ESP32', iconKey: 'wifi' },
  { name: 'Arduino', iconKey: 'circuitBoard' },
  { name: 'IoT', iconKey: 'radio' },
  { name: 'Artificial Intelligence', iconKey: 'sparkles' },
  { name: 'UI/UX Design', iconKey: 'layout' },
  { name: 'Figma', iconKey: 'penTool' },
] as const;

export const WHAT_I_DO_CARDS = [
  {
    id: 'software',
    title: 'Software Development',
    description:
      'Building modern websites, applications, and intelligent software solutions.',
    focus: 'React • Python • Flask • Full Stack',
    iconKey: 'code2',
  },
  {
    id: 'hardware',
    title: 'Hardware & IoT',
    description:
      'Developing embedded systems, robotics, connected devices, and automation solutions.',
    focus: 'ESP32 • Arduino • Robotics • Sensors',
    iconKey: 'cpu',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description:
      'Designing intuitive user experiences, modern interfaces, and interactive prototypes.',
    focus: 'Figma • Design Systems • Prototyping',
    iconKey: 'compass',
  },
  {
    id: 'creative',
    title: 'Creative Technology',
    description:
      'Creating digital content, editing videos, and developing engaging visual experiences.',
    focus: 'Video Editing • Storytelling • Product Media',
    iconKey: 'clapperboard',
  },
] as const;

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'HARDWARE',
  'SOFTWARE',
  'IOT',
  'ROBOTICS',
  'CREATIVE STUDIO',
];

export const GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: 'rover-prototype',
    type: 'image',
    src: '/images/gallery/rover-prototype-1.jpg',
    title: 'Six-Wheel Rover Chassis',
    category: 'ROBOTICS',
    caption: 'Articulated multi-wheel rover prototype with onboard microcontroller electronics.',
  },
  {
    id: 'esp32-board',
    type: 'image',
    src: '/images/gallery/esp32-board.jpg',
    title: 'ESP32 IoT Controller',
    category: 'IOT',
    caption: 'Wi-Fi & Bluetooth microcontroller wired for real-time telemetry and sensor loops.',
  },
  {
    id: 'embedded-lab',
    type: 'image',
    src: '/images/gallery/embedded-lab.jpg',
    title: 'Firmware & Code Session',
    category: 'SOFTWARE',
    caption: 'Collaborative embedded firmware development and live serial debugging.',
  },
  {
    id: 'enclosure-video',
    type: 'video',
    src: '/videos/gallery/enclosure-integration.mp4',
    poster: '/images/gallery/enclosure-integration-poster.jpg',
    title: 'Prototype Enclosure Test',
    category: 'HARDWARE',
    caption: 'Live team testing of custom hardware enclosure, airflow, and embedded controls.',
  },
  {
    id: 'autonomous-rover',
    type: 'image',
    src: '/images/gallery/autonomous-rover.jpg',
    title: 'Autonomous Mobility Build',
    category: 'ROBOTICS',
    caption: 'All-terrain chassis with integrated LED array and high-grip wheels.',
  },
  {
    id: 'smart-waste-iot',
    type: 'image',
    src: '/images/gallery/smart-waste-iot.jpg',
    title: 'Smart Wet/Dry Sorter',
    category: 'IOT',
    caption: 'Ultrasonic and moisture-sensing automated waste segregation prototype.',
  },
  {
    id: 'esp32-sensor-video',
    type: 'video',
    src: '/videos/gallery/esp32-sensor-fan.mp4',
    poster: '/images/gallery/esp32-sensor-fan-poster.jpg',
    title: 'ESP32 Sensor Automation',
    category: 'IOT',
    caption: 'Gas sensor triggering automated fan actuation via ESP32 telemetry.',
  },
  {
    id: 'quadruped-bot',
    type: 'image',
    src: '/images/gallery/quadruped-bot.jpg',
    title: 'Quadruped Robot Platform',
    category: 'ROBOTICS',
    caption: 'Multi-servo articulated quadruped platform with onboard compute.',
  },
  {
    id: 'motor-driver-circuit',
    type: 'image',
    src: '/images/gallery/motor-driver-circuit.jpg',
    title: 'Multi-Driver Control Array',
    category: 'HARDWARE',
    caption: 'Triple L298N motor driver bank, buck regulator, and Li-ion power stage.',
  },
  {
    id: 'wiring-session-video',
    type: 'video',
    src: '/videos/gallery/hardware-wiring-session.mp4',
    poster: '/images/gallery/hardware-wiring-poster.jpg',
    title: 'Circuit Wiring & Assembly',
    category: 'HARDWARE',
    caption: 'Hands-on assembly, multimeter diagnostics, and power bus wiring.',
  },
  {
    id: 'arduino-uno-test',
    type: 'image',
    src: '/images/gallery/arduino-uno-test.jpg',
    title: 'Arduino Uno Bench Test',
    category: 'HARDWARE',
    caption: 'USB-powered microcontroller validation and GPIO signal verification.',
  },
  {
    id: 'rover-pitch',
    type: 'image',
    src: '/images/gallery/rover-pitch.jpg',
    title: 'Technical Rover Pitch',
    category: 'CREATIVE STUDIO',
    caption: 'Presenting rover mobility architecture and IoT telemetry live.',
  },
  {
    id: 'tn-impact-2026',
    type: 'image',
    src: '/images/gallery/tn-impact-2026.jpg',
    title: 'TN-IMPACT 2026 Showcase',
    category: 'CREATIVE STUDIO',
    caption: 'Demonstrating the custom hardware rover at TN-IMPACT 2026.',
  },
  {
    id: 'first-prize-award',
    type: 'image',
    src: '/images/gallery/first-prize-award.jpg',
    title: 'First Prize Recognition',
    category: 'SOFTWARE',
    caption: 'Team First Prize Award recognition at Click Solutions technical showcase.',
  },
  {
    id: 'euphoria-2026',
    type: 'image',
    src: '/images/gallery/euphoria-2026.jpg',
    title: 'Euphoria 2026 Tech Fest',
    category: 'CREATIVE STUDIO',
    caption: 'Representing the engineering team at Euphoria 2026.',
  },
  {
    id: 'field-rover-demo',
    type: 'image',
    src: '/images/gallery/field-rover-demo.jpg',
    title: 'Outdoor Field Calibration',
    category: 'ROBOTICS',
    caption: 'Outdoor deployment and mechanical inspection of the six-wheel rover.',
  },
];

export const CONTACT_INFO = {
  fullName: 'ARAVIND R',
  personalEmail: 'ajitharavind118@gmail.com',
  collegeEmail: 'aravind.902429@sxcce.edu.in',
  phoneDisplay: '+91 9344482332',
  phoneHref: '+919344482332',
  whatsappUrl:
    'https://wa.me/919344482332?text=Hi%20Aravind%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  college: "St. Xavier's Catholic College of Engineering",
  department: 'Artificial Intelligence and Data Science',
  location: 'Nagercoil, Tamil Nadu, India',
  shortLocation: 'Tamil Nadu, India',
  githubUsername: 'ajitharavind118',
  githubUrl: 'https://github.com/ajitharavind118',
  linkedinUrl: 'https://www.linkedin.com/in/aravind-tech/',
  linkedinTitle: 'Full Stack Developer | UI/UX Designer | IoT & Hardware Developer',
  availabilityBadges: [
    'OPEN TO INTERNSHIPS',
    'OPEN TO FREELANCE',
    'OPEN TO COLLABORATION',
  ],
  formEndpoint:
    import.meta.env.VITE_CONTACT_ENDPOINT ||
    'https://formsubmit.co/ajax/ajitharavind118@gmail.com',
} as const;

export const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/aravind-tech/' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/ajitharavind118' },
  { id: 'instagram', label: 'Instagram', placeholderNote: 'Instagram profile URL placeholder — ready to connect your link.' },
  { id: 'youtube', label: 'YouTube', placeholderNote: 'YouTube channel URL placeholder — ready to connect your link.' },
] as const;

export const ABOUT_SPECIALIZATIONS = [
  {
    number: '01',
    title: 'SOFTWARE DEVELOPMENT',
    description:
      'Building modern websites, web applications, backend systems, and practical software solutions.',
    iconKey: 'code2',
  },
  {
    number: '02',
    title: 'UI/UX DESIGN',
    description:
      'Creating user-friendly interfaces, modern digital experiences, wireframes, and interactive prototypes.',
    iconKey: 'compass',
  },
  {
    number: '03',
    title: 'HARDWARE & IoT',
    description:
      'Developing embedded systems, ESP32 projects, robotics, automation, and connected hardware solutions.',
    iconKey: 'cpu',
  },
  {
    number: '04',
    title: 'ARTIFICIAL INTELLIGENCE',
    description:
      'Exploring intelligent applications, AI-powered solutions, computer vision, and automation.',
    iconKey: 'brain',
  },
  {
    number: '05',
    title: 'CREATIVE TECHNOLOGY',
    description:
      'Creating digital content, editing videos, producing reels, and developing engaging visual experiences.',
    iconKey: 'clapperboard',
  },
] as const;

export const ABOUT_EXPERIENCE = [
  {
    index: 'EXPERIENCE 01',
    position: 'Linux & Python Development Intern',
    organization: 'NIMS Private Limited',
    location: 'Kochi, Ernakulam, Kerala',
    description:
      'Completed an internship focused on Linux and Python development, working with web application development, server environments, and private cloud storage solutions.',
    technologies: ['Linux', 'Python', 'Flask', 'SQLite', 'HTML', 'CSS'],
  },
  {
    index: 'EXPERIENCE 02',
    position: 'Product Developer | Sales & Creative Media',
    organization: 'Nexus Park',
    description:
      'Currently involved in product development, sales activities, content creation, and video editing, combining technical development with creative and business-oriented work.',
    technologies: [],
  },
  {
    index: 'EXPERIENCE 03',
    position: 'AWS Student Builder',
    organization: "St. Xavier's Catholic College of Engineering",
    description:
      'Exploring cloud technologies, developing technical knowledge, and engaging with the AWS student builder ecosystem.',
    technologies: [],
  },
] as const;

export const ABOUT_EDUCATION = {
  institution: "St. Xavier's Catholic College of Engineering",
  degree: 'Bachelor of Technology (B.Tech)',
  department: 'Artificial Intelligence and Data Science',
  location: 'Nagercoil, Tamil Nadu, India',
  expectedGraduation: '2028',
} as const;

export const ABOUT_TECHNICAL_INTERESTS = [
  {
    category: 'SOFTWARE',
    iconKey: 'terminal',
    items: ['Python', 'JavaScript', 'React', 'HTML', 'CSS', 'Flask'],
  },
  {
    category: 'DESIGN',
    iconKey: 'penTool',
    items: ['UI/UX Design', 'Figma', 'Prototyping'],
  },
  {
    category: 'HARDWARE',
    iconKey: 'circuitBoard',
    items: ['ESP32', 'Arduino', 'Embedded Systems', 'Robotics'],
  },
  {
    category: 'IoT',
    iconKey: 'radio',
    items: ['IoT Automation', 'Smart Monitoring', 'Connected Devices'],
  },
  {
    category: 'CREATIVE',
    iconKey: 'film',
    items: ['Content Creation', 'Video Editing', 'Digital Storytelling'],
  },
] as const;

export interface ExperienceTimelineEntry {
  id: string;
  stageLabel: string;
  statusBadge: string;
  position: string;
  organizationLabel: 'Company' | 'Organization' | 'Institution';
  organization: string;
  location?: string;
  description: string;
  listTitle: 'Key Areas' | 'Responsibilities' | 'Focus Areas';
  listItems: readonly string[];
  technologies?: readonly string[];
}

export const EXPERIENCE_TIMELINE: readonly ExperienceTimelineEntry[] = [
  {
    id: 'nims-internship',
    stageLabel: 'EXPERIENCE 01 – INTERNSHIP',
    statusBadge: 'Technical Internship',
    position: 'Linux & Python Development Intern',
    organizationLabel: 'Company',
    organization: 'NIMS Private Limited',
    location: 'Kochi, Ernakulam, Kerala',
    description:
      'Completed a technical internship focused on Linux system development and Python application development. Worked on practical software development and server-based applications.',
    listTitle: 'Key Areas',
    listItems: [
      'Linux System Administration',
      'Python Development',
      'Flask Web Development',
      'Private Cloud Storage',
      'SQLite Database',
      'Linux Server Deployment',
    ],
    technologies: ['Linux', 'Python', 'Flask', 'SQLite', 'HTML', 'CSS'],
  },
  {
    id: 'nexus-park',
    stageLabel: 'EXPERIENCE 02 – CURRENT PROFESSIONAL EXPERIENCE',
    statusBadge: 'Active Role',
    position: 'Product Developer | Sales & Creative Media',
    organizationLabel: 'Organization',
    organization: 'Nexus Park',
    description:
      'Currently working across product development, sales, content creation, and video editing. Combining technical knowledge with creative thinking and business communication to support product development and digital engagement.',
    listTitle: 'Responsibilities',
    listItems: [
      'Product Development',
      'Product Research',
      'Sales Activities',
      'Client Communication',
      'Content Creation',
      'Video Editing',
      'Promotional Content Development',
    ],
  },
  {
    id: 'aws-student-builder',
    stageLabel: 'EXPERIENCE 03 – AWS STUDENT BUILDER',
    statusBadge: 'Student Builder',
    position: 'AWS Student Builder',
    organizationLabel: 'Institution',
    organization: "St. Xavier's Catholic College of Engineering",
    description:
      'Engaging with cloud technology and exploring the AWS ecosystem as a student builder while developing technical knowledge and practical technology skills.',
    listTitle: 'Focus Areas',
    listItems: [
      'Cloud Technology',
      'AWS Ecosystem',
      'Technical Learning',
      'Project Exploration',
      'Technology Community Engagement',
    ],
  },
];

export const EXPERIENCE_HIGHLIGHTS = [
  { label: 'Software Development', iconKey: 'code2' },
  { label: 'Product Development', iconKey: 'layers' },
  { label: 'Linux Administration', iconKey: 'terminal' },
  { label: 'Cloud Technology', iconKey: 'cloud' },
  { label: 'Hardware & IoT', iconKey: 'cpu' },
  { label: 'Creative Media', iconKey: 'sparkles' },
  { label: 'Video Production', iconKey: 'video' },
  { label: 'Sales & Communication', iconKey: 'handshake' },
] as const;

export type SkillCategoryId =
  | 'software'
  | 'design'
  | 'hardware'
  | 'iot'
  | 'ai'
  | 'cloud'
  | 'creative';

export interface SkillDomain {
  id: SkillCategoryId;
  number: string;
  filterLabel: string;
  heading: string;
  highlightBadge?: string;
  iconKey:
    | 'code2'
    | 'compass'
    | 'cpu'
    | 'radio'
    | 'brain'
    | 'cloud'
    | 'clapperboard';
  skills: readonly string[];
}

export const SKILL_DOMAINS: readonly SkillDomain[] = [
  {
    id: 'software',
    number: '01',
    filterLabel: 'Software',
    heading: 'Software Development',
    iconKey: 'code2',
    skills: [
      'Python',
      'JavaScript',
      'HTML5',
      'CSS3',
      'React.js',
      'Flask',
      'SQL',
      'SQLite',
      'REST API Development',
      'Backend Development',
      'Frontend Development',
    ],
  },
  {
    id: 'design',
    number: '02',
    filterLabel: 'UI/UX Design',
    heading: 'Design & User Experience',
    iconKey: 'compass',
    skills: [
      'UI Design',
      'UX Design',
      'Figma',
      'Wireframing',
      'Prototyping',
      'Responsive Web Design',
      'Design Systems',
      'User Interface Development',
    ],
  },
  {
    id: 'hardware',
    number: '03',
    filterLabel: 'Hardware',
    heading: 'Hardware Engineering',
    iconKey: 'cpu',
    skills: [
      'ESP32',
      'ESP32-CAM',
      'Arduino',
      'NodeMCU',
      'Embedded Systems',
      'Sensors & Actuators',
      'Motor Drivers',
      'Robotics',
      'Hardware Prototyping',
      'Electronic Circuit Development',
    ],
  },
  {
    id: 'iot',
    number: '04',
    filterLabel: 'IoT',
    heading: 'Internet of Things',
    iconKey: 'radio',
    skills: [
      'IoT Development',
      'Blynk IoT',
      'Telegram Bot Integration',
      'Wireless Communication',
      'Remote Monitoring',
      'Sensor Data Collection',
      'Smart Automation',
      'Device Connectivity',
    ],
  },
  {
    id: 'ai',
    number: '05',
    filterLabel: 'AI & Vision',
    heading: 'Artificial Intelligence & Computer Vision',
    iconKey: 'brain',
    skills: [
      'AI Application Development',
      'Machine Learning Fundamentals',
      'Computer Vision',
      'OpenCV',
      'MediaPipe',
      'AI API Integration',
      'Voice Assistant Development',
      'AI-powered Applications',
    ],
  },
  {
    id: 'cloud',
    number: '06',
    filterLabel: 'Cloud & Tools',
    heading: 'Cloud & Developer Tools',
    highlightBadge: 'AWS Student Builder',
    iconKey: 'cloud',
    skills: [
      'AWS Ecosystem',
      'Linux',
      'Ubuntu',
      'Git',
      'GitHub',
      'VS Code',
      'Arduino IDE',
      'Postman',
      'Database Management',
    ],
  },
  {
    id: 'creative',
    number: '07',
    filterLabel: 'Creative Media',
    heading: 'Creative Technology',
    iconKey: 'clapperboard',
    skills: [
      'Content Creation',
      'Video Editing',
      'Instagram Reels',
      'Video Production',
      'Promotional Videos',
      'Digital Storytelling',
      'Thumbnail Design',
      'Social Media Content',
    ],
  },
];

export const DEVELOPMENT_APPROACH_STEPS = [
  {
    step: '01',
    title: 'DISCOVER',
    description: 'Understand the problem and identify opportunities.',
    iconKey: 'search',
  },
  {
    step: '02',
    title: 'DESIGN',
    description: 'Create the user experience and technical architecture.',
    iconKey: 'penTool',
  },
  {
    step: '03',
    title: 'DEVELOP',
    description: 'Build, integrate, and implement the solution.',
    iconKey: 'wrench',
  },
  {
    step: '04',
    title: 'DELIVER',
    description: 'Test, refine, and deliver the final product.',
    iconKey: 'rocket',
  },
] as const;

export type ProjectFilterCategory =
  | 'ALL PROJECTS'
  | 'AI & SOFTWARE'
  | 'WEB DEVELOPMENT'
  | 'HARDWARE'
  | 'IoT & AUTOMATION'
  | 'ROBOTICS';

export interface ProjectMediaAsset {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  caption: string;
}

export interface PortfolioProject {
  id: string;
  code: string;
  name: string;
  category: string;
  filterCategories: readonly Exclude<ProjectFilterCategory, 'ALL PROJECTS'>[];
  shortDescription: string;
  featuresTitle: 'Features' | 'Focus' | 'Key Features';
  features: readonly string[];
  technologies: readonly string[];
  technologiesNote?: string;
  iconKey:
    | 'mic'
    | 'briefcase'
    | 'sparkles'
    | 'hand'
    | 'cog'
    | 'car'
    | 'flame'
    | 'radio'
    | 'shield';
  coverImage?: string;
  gallery: readonly ProjectMediaAsset[];
  problemStatement: string;
  proposedSolution: string;
  workingPrinciple: string;
  githubUrl?: string;
  githubPlaceholder: string;
  liveDemoUrl?: string;
  liveDemoPlaceholder: string;
  featured?: boolean;
}

export const PROJECT_FILTER_OPTIONS: readonly ProjectFilterCategory[] = [
  'ALL PROJECTS',
  'AI & SOFTWARE',
  'WEB DEVELOPMENT',
  'HARDWARE',
  'IoT & AUTOMATION',
  'ROBOTICS',
];

export const FEATURED_PROJECT: PortfolioProject = {
  id: 'kalm-ra-02',
  code: 'FEATURED PROJECT',
  name: 'KALM-RA-02 – Stair-Climbing Unmanned Ground Vehicle',
  category: 'Advanced Robotics | IoT | Hardware Engineering',
  filterCategories: ['ROBOTICS', 'IoT & AUTOMATION', 'HARDWARE'],
  shortDescription:
    'A compact stair-climbing unmanned ground vehicle designed for remote surveillance and emergency monitoring applications.',
  featuresTitle: 'Key Features',
  features: [
    'Stair-climbing mechanism',
    'FPV control',
    'Remote operation',
    'Fire and smoke detection concepts',
    'Robotics and embedded system integration',
  ],
  technologies: ['Robotics', 'IoT', 'Hardware Engineering', 'Embedded Systems', 'FPV Control'],
  technologiesNote: 'Editable placeholder — expand full microcontroller/sensor BOM in portfolio.ts.',
  iconKey: 'shield',
  coverImage: '/images/gallery/rover-prototype-1.jpg',
  gallery: [
    {
      type: 'image',
      src: '/images/gallery/rover-prototype-1.jpg',
      caption: 'KALM-RA-02 six-wheel articulated stair-climbing chassis prototype.',
    },
    {
      type: 'image',
      src: '/images/projects/kalm-ra-02-components.jpg',
      caption: 'Custom wheels, articulated frame links, motor drivers, and power assembly.',
    },
    {
      type: 'image',
      src: '/images/gallery/tn-impact-2026.jpg',
      caption: 'KALM-RA-02 rover presented at TN-IMPACT 2026.',
    },
    {
      type: 'image',
      src: '/images/gallery/field-rover-demo.jpg',
      caption: 'Outdoor field testing and inspection of the rover platform.',
    },
  ],
  problemStatement:
    'Emergency monitoring and remote inspection across uneven terrain and staircases pose significant safety risks for human operators.',
  proposedSolution:
    'A compact stair-climbing unmanned ground vehicle integrating articulated mobility, FPV control, and fire/smoke detection concepts for remote surveillance.',
  workingPrinciple:
    'Articulated multi-wheel chassis geometry navigates elevation changes while onboard embedded controllers relay telemetry and FPV control from a remote operator.',
  githubPlaceholder: 'Editable placeholder — connect KALM-RA-02 repository URL in src/data/portfolio.ts.',
  liveDemoPlaceholder: 'Editable placeholder — attach full FPV field run video URL in src/data/portfolio.ts.',
  featured: true,
};

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'ai-voice-assistant',
    code: 'PROJECT 01',
    name: 'AI VOICE ASSISTANT',
    category: 'Artificial Intelligence',
    filterCategories: ['AI & SOFTWARE'],
    shortDescription:
      'An AI-powered voice assistant designed to interact with users through voice commands and provide intelligent assistance.',
    featuresTitle: 'Features',
    features: [
      'Voice interaction',
      'Speech-based commands',
      'Intelligent responses',
    ],
    technologies: ['Artificial Intelligence', 'Voice Interaction'],
    technologiesNote: 'Editable placeholder — specify Python/AI libraries used in src/data/portfolio.ts.',
    iconKey: 'mic',
    gallery: [],
    problemStatement:
      'Hands-free interaction with digital tools requires an intuitive conversational interface rather than manual menu navigation.',
    proposedSolution:
      'An AI-powered voice assistant built to understand spoken commands and return intelligent, context-relevant responses.',
    workingPrinciple:
      'Captures user speech input, processes spoken commands through an AI response pipeline, and delivers voice-driven assistance.',
    githubPlaceholder: 'Editable placeholder — add AI Voice Assistant GitHub repository URL.',
    liveDemoPlaceholder: 'Editable placeholder — add live demo or screen recording link.',
  },
  {
    id: 'inclusive-job-finder',
    code: 'PROJECT 02',
    name: 'INCLUSIVE JOB FINDER',
    category: 'Software Development',
    filterCategories: ['AI & SOFTWARE', 'WEB DEVELOPMENT'],
    shortDescription:
      'An application designed to help differently-abled individuals access suitable employment opportunities more easily.',
    featuresTitle: 'Focus',
    features: [
      'Inclusive technology',
      'Employment accessibility',
      'User-friendly interface',
    ],
    technologies: ['Software Development', 'Accessible UI'],
    technologiesNote: 'Editable placeholder — specify web/app stack in src/data/portfolio.ts.',
    iconKey: 'briefcase',
    gallery: [],
    problemStatement:
      'Standard job portals often create accessibility and discovery barriers for differently-abled job seekers.',
    proposedSolution:
      'A dedicated application focused on inclusive technology, simplified navigation, and matching accessible employment opportunities.',
    workingPrinciple:
      'Organizes employment listings around accessibility and usability so differently-abled candidates can discover suitable roles with minimal friction.',
    githubPlaceholder: 'Editable placeholder — add Inclusive Job Finder repository URL.',
    liveDemoPlaceholder: 'Editable placeholder — add deployed web app or prototype URL.',
  },
  {
    id: 'lipsys-ai',
    code: 'PROJECT 03',
    name: 'LIPSYS AI',
    category: 'AI & Software',
    filterCategories: ['AI & SOFTWARE', 'WEB DEVELOPMENT'],
    shortDescription:
      'An AI-powered startup planning platform that transforms startup ideas into structured roadmaps and provides guidance for building and managing a business.',
    featuresTitle: 'Features',
    features: [
      'Startup idea analysis',
      'Business roadmap generation',
      'Startup planning',
      'Agency and service research',
      'Business development guidance',
    ],
    technologies: ['AI & Software', 'Startup Planning Platform'],
    technologiesNote: 'Editable placeholder — add frontend/AI backend stack details in src/data/portfolio.ts.',
    iconKey: 'sparkles',
    gallery: [],
    problemStatement:
      'Early-stage founders often struggle to turn raw startup concepts into actionable roadmaps, service research, and structured execution plans.',
    proposedSolution:
      'An AI-powered startup planning platform that analyzes startup ideas and generates structured business roadmaps and development guidance.',
    workingPrinciple:
      'Evaluates a founder’s startup concept, breaks down strategic stages, and provides structured planning, service research, and execution guidance.',
    githubPlaceholder: 'Editable placeholder — add LIPSYS AI GitHub repository URL.',
    liveDemoPlaceholder: 'Editable placeholder — add LIPSYS AI live platform URL.',
  },
  {
    id: 'hand-gesture-drawing',
    code: 'PROJECT 04',
    name: 'HAND GESTURE DRAWING APPLICATION',
    category: 'AI & Computer Vision',
    filterCategories: ['AI & SOFTWARE'],
    shortDescription:
      'A touchless drawing application that allows users to draw and erase using hand gestures.',
    featuresTitle: 'Features',
    features: [
      'Hand tracking',
      'Virtual drawing brush',
      'Gesture-based drawing',
      'Eraser functionality',
      'Touchless interaction',
    ],
    technologies: ['AI & Computer Vision', 'Hand Tracking'],
    technologiesNote: 'Editable placeholder — add OpenCV/MediaPipe/Python details if desired in src/data/portfolio.ts.',
    iconKey: 'hand',
    gallery: [],
    problemStatement:
      'Digital sketching typically relies on physical touchscreens, mice, or styluses, limiting touchless interactive canvas experiences.',
    proposedSolution:
      'A computer-vision application enabling users to draw and erase strokes purely through tracked hand gestures.',
    workingPrinciple:
      'Tracks hand landmarks in real time to toggle between virtual brush drawing and gesture-activated erasing without physical contact.',
    githubPlaceholder: 'Editable placeholder — add Hand Gesture Drawing repository URL.',
    liveDemoPlaceholder: 'Editable placeholder — add webcam demo recording URL.',
  },
  {
    id: 'stepper-rover',
    code: 'PROJECT 05',
    name: 'STEPPER ROVER',
    category: 'Robotics & Hardware',
    filterCategories: ['ROBOTICS', 'HARDWARE'],
    shortDescription:
      'A robotic rover developed using stepper motor technology, demonstrating hardware integration and robotic movement.',
    featuresTitle: 'Features',
    features: [
      'Stepper motor drive',
      'Hardware integration',
      'Controlled robotic movement',
    ],
    technologies: ['Robotics', 'Hardware', 'Stepper Motor Technology', 'Motor Drivers'],
    iconKey: 'cog',
    coverImage: '/images/gallery/motor-driver-circuit.jpg',
    gallery: [
      {
        type: 'image',
        src: '/images/gallery/motor-driver-circuit.jpg',
        caption: 'Multi-driver motor control stage and breadboard power layout.',
      },
      {
        type: 'image',
        src: '/images/gallery/arduino-uno-test.jpg',
        caption: 'Microcontroller bench verification for motor signal control.',
      },
    ],
    problemStatement:
      'Demonstrating controlled, repeatable robotic locomotion requires synchronized motor actuation and dependable driver electronics.',
    proposedSolution:
      'A robotic rover built around stepper motor technology to showcase hardware-level motor integration and controlled movement.',
    workingPrinciple:
      'Control signals from the embedded controller drive motor driver stages to actuate stepper motion with coordinated wheel movement.',
    githubPlaceholder: 'Editable placeholder — add Stepper Rover firmware repository URL.',
    liveDemoPlaceholder: 'Editable placeholder — add Stepper Rover bench test video URL.',
  },
  {
    id: 'bluetooth-rc-car',
    code: 'PROJECT 06',
    name: 'BLUETOOTH CONTROLLED RC CAR',
    category: 'Robotics & Embedded Systems',
    filterCategories: ['ROBOTICS', 'HARDWARE'],
    shortDescription:
      'A remotely controlled robotic vehicle operated through Bluetooth connectivity using a mobile device.',
    featuresTitle: 'Features',
    features: [
      'Bluetooth communication',
      'Mobile-based control',
      'Wireless vehicle operation',
    ],
    technologies: ['Robotics', 'Embedded Systems', 'Arduino', 'Bluetooth'],
    iconKey: 'car',
    coverImage: '/images/projects/bluetooth-rc-car.jpg',
    gallery: [
      {
        type: 'image',
        src: '/images/projects/bluetooth-rc-car.jpg',
        caption: '4WD Arduino Uno RC vehicle wired with motor driver and wireless module.',
      },
      {
        type: 'image',
        src: '/images/projects/rc-car-assembly.jpg',
        caption: 'Hands-on mechanical and circuit assembly of the RC vehicle chassis.',
      },
    ],
    problemStatement:
      'Wired vehicle control restricts mobility; a compact wireless link allows responsive mobile-based remote driving.',
    proposedSolution:
      'A robotic RC vehicle pairing an embedded controller with Bluetooth communication for direct smartphone operation.',
    workingPrinciple:
      'Directional commands sent from a mobile device over Bluetooth are decoded by the onboard controller to drive the chassis motors.',
    githubPlaceholder: 'Editable placeholder — add Bluetooth RC Car sketch repository URL.',
    liveDemoPlaceholder: 'Editable placeholder — add RC car drive test video URL.',
  },
  {
    id: 'iot-gas-leakage',
    code: 'PROJECT 07',
    name: 'IoT GAS LEAKAGE DETECTION SYSTEM',
    category: 'IoT & Automation',
    filterCategories: ['IoT & AUTOMATION', 'HARDWARE'],
    shortDescription:
      'An IoT-based gas monitoring and safety system designed to detect gas leakage and provide mobile connectivity for monitoring.',
    featuresTitle: 'Features',
    features: [
      'Gas leakage detection',
      'Sensor-based monitoring',
      'Mobile connectivity',
      'Leakage alerts',
    ],
    technologies: ['IoT', 'Automation', 'ESP32', 'Gas Sensor'],
    iconKey: 'flame',
    coverImage: '/images/gallery/esp32-sensor-fan-poster.jpg',
    gallery: [
      {
        type: 'video',
        src: '/videos/gallery/esp32-sensor-fan.mp4',
        poster: '/images/gallery/esp32-sensor-fan-poster.jpg',
        caption: 'Bench test of gas sensor detection triggering automated fan response via ESP32.',
      },
      {
        type: 'video',
        src: '/videos/gallery/enclosure-integration.mp4',
        poster: '/images/gallery/enclosure-integration-poster.jpg',
        caption: 'Team testing of prototype safety enclosure and ventilation setup.',
      },
      {
        type: 'video',
        src: '/videos/gallery/hardware-wiring-session.mp4',
        poster: '/images/gallery/hardware-wiring-poster.jpg',
        caption: 'Circuit wiring and sensor diagnostics inside the enclosure.',
      },
      {
        type: 'image',
        src: '/images/gallery/esp32-board.jpg',
        caption: 'ESP32 microcontroller configured for wireless monitoring.',
      },
    ],
    problemStatement:
      'Undetected gas leaks create severe safety hazards when monitoring relies solely on manual presence near the source.',
    proposedSolution:
      'An IoT gas monitoring and safety system combining continuous sensor detection with mobile connectivity and leakage alerts.',
    workingPrinciple:
      'Continuously samples ambient gas levels via onboard sensors; when thresholds are exceeded, triggers automated safety response and mobile alerts.',
    githubPlaceholder: 'Editable placeholder — add IoT Gas Leakage System repository URL.',
    liveDemoPlaceholder: 'Lab test videos available in the Project Gallery below.',
  },
  {
    id: 'iot-surveillance-rover',
    code: 'PROJECT 08',
    name: 'IoT SURVEILLANCE ROVER',
    category: 'IoT & Robotics',
    filterCategories: ['IoT & AUTOMATION', 'ROBOTICS'],
    shortDescription:
      'An IoT-enabled surveillance rover that can be remotely operated through a mobile device for monitoring and surveillance applications.',
    featuresTitle: 'Features',
    features: [
      'Remote rover control',
      'Mobile-based operation',
      'Surveillance functionality',
      'Wireless connectivity',
    ],
    technologies: ['IoT', 'Robotics', 'ESP32', 'Wireless Connectivity'],
    iconKey: 'radio',
    coverImage: '/images/gallery/autonomous-rover.jpg',
    gallery: [
      {
        type: 'image',
        src: '/images/gallery/autonomous-rover.jpg',
        caption: 'Surveillance rover build with top camera module and forward LED array.',
      },
      {
        type: 'image',
        src: '/images/projects/surveillance-rover-wiring.jpg',
        caption: 'Internal ESP32 controller and motor wiring inside the rover chassis.',
      },
      {
        type: 'image',
        src: '/images/projects/esp32-ultrasonic-bench.jpg',
        caption: 'ESP32 and ultrasonic sensor bench verification.',
      },
    ],
    problemStatement:
      'Remote inspection of constrained or hazardous spaces requires mobile visual awareness without putting personnel on site.',
    proposedSolution:
      'An IoT-enabled surveillance rover operated wirelessly from a mobile device for remote monitoring applications.',
    workingPrinciple:
      'Wireless commands from a mobile interface control rover movement while onboard surveillance hardware supports remote visual monitoring.',
    githubPlaceholder: 'Editable placeholder — add IoT Surveillance Rover repository URL.',
    liveDemoPlaceholder: 'Editable placeholder — add remote surveillance test video URL.',
  },
];

export const PROJECT_GALLERY_ITEMS: readonly (ProjectMediaAsset & {
  id: string;
  projectName: string;
  category: string;
})[] = [
  {
    id: 'pg-kalm-chassis',
    type: 'image',
    src: '/images/gallery/rover-prototype-1.jpg',
    projectName: 'KALM-RA-02 UGV',
    category: 'ROBOTICS',
    caption: 'KALM-RA-02 six-wheel articulated stair-climbing prototype.',
  },
  {
    id: 'pg-kalm-parts',
    type: 'image',
    src: '/images/projects/kalm-ra-02-components.jpg',
    projectName: 'KALM-RA-02 UGV',
    category: 'HARDWARE',
    caption: 'Custom wheels, frame geometry, and dual motor driver electronics.',
  },
  {
    id: 'pg-gas-sensor-video',
    type: 'video',
    src: '/videos/gallery/esp32-sensor-fan.mp4',
    poster: '/images/gallery/esp32-sensor-fan-poster.jpg',
    projectName: 'IoT Gas Leakage Detection',
    category: 'IoT & AUTOMATION',
    caption: 'ESP32 gas sensor triggering automated fan actuation on the bench.',
  },
  {
    id: 'pg-surveillance-rover',
    type: 'image',
    src: '/images/gallery/autonomous-rover.jpg',
    projectName: 'IoT Surveillance Rover',
    category: 'IoT & ROBOTICS',
    caption: 'Surveillance rover with camera mount and illuminated front deck.',
  },
  {
    id: 'pg-enclosure-video',
    type: 'video',
    src: '/videos/gallery/enclosure-integration.mp4',
    poster: '/images/gallery/enclosure-integration-poster.jpg',
    projectName: 'IoT Gas Leakage Detection',
    category: 'HARDWARE',
    caption: 'Team testing of hardware enclosure and embedded ventilation.',
  },
  {
    id: 'pg-rc-car',
    type: 'image',
    src: '/images/projects/bluetooth-rc-car.jpg',
    projectName: 'Bluetooth Controlled RC Car',
    category: 'ROBOTICS',
    caption: '4WD Arduino Uno RC vehicle with motor driver and Bluetooth wiring.',
  },
  {
    id: 'pg-wiring-video',
    type: 'video',
    src: '/videos/gallery/hardware-wiring-session.mp4',
    poster: '/images/gallery/hardware-wiring-poster.jpg',
    projectName: 'Hardware Prototyping',
    category: 'HARDWARE',
    caption: 'Live circuit wiring and diagnostic testing in the lab.',
  },
  {
    id: 'pg-surveillance-wiring',
    type: 'image',
    src: '/images/projects/surveillance-rover-wiring.jpg',
    projectName: 'IoT Surveillance Rover',
    category: 'EMBEDDED SYSTEMS',
    caption: 'Internal ESP32 wiring and motor control bus inside the rover.',
  },
];
