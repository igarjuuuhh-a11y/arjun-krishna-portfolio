export interface ProjectCard {
  id: string;
  index: string;
  title: string;
  tagline: string;
  year: string;
  image: string;
  alt: string;
  description: string;
  technologies: string[];
}

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Engineering',
    description: 'Learning and building with technology.',
  },
  {
    index: '02',
    title: 'Creativity',
    description: 'Designing and visual storytelling.',
  },
  {
    index: '03',
    title: 'Exploration',
    description: 'Always learning something new.',
  },
];

export const SKILL_CATEGORIES = [
  {
    index: '01',
    title: 'Development',
    items: [
      'HTML & CSS',
      'JavaScript',
      'React JS',
      'Python',
      'Java',
      'Flutter & Dart',
      'Firebase',
      'SQL / SQLite',
    ],
  },
  {
    index: '02',
    title: 'Creative & Design',
    items: [
      'Graphic Design',
      'UI/UX Design',
      'Adobe Photoshop',
      'CorelDRAW',
      'Canva',
      'Visual Composition',
    ],
  },
  {
    index: '03',
    title: 'Media & Production',
    items: [
      'Video Editing',
      'Videography',
      'Adobe Premiere Pro',
      'After Effects',
      'DaVinci Resolve',
      'Motion Graphics',
    ],
  },
];

export const PORTFOLIO_PROJECTS: ProjectCard[] = [
  {
    id: 'appointment-booking-platform',
    index: '01',
    title: 'Appointment Booking Platform',
    tagline: 'A smarter way to manage appointments.',
    year: '2026',
    image: import.meta.env.BASE_URL + 'assets/project_appointment_platform_1798740132861.jpg',
    alt: 'Dark studio photograph of a laptop showing a clean scheduling dashboard with burnt-orange accent bars',
    description:
      'A web-based appointment booking platform featuring a dashboard, AI chatbot, Firebase authentication and Google Sheets integration for managing user information.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Chart.js'],
  },
  {
    id: 'cinelog',
    index: '02',
    title: 'Cinelog',
    tagline: 'A space for cinema enthusiasts.',
    year: '2025',
    image: import.meta.env.BASE_URL + 'assets/project_cinelog_cinema_1798740133881.jpg',
    alt: '35mm film strip, matte black cinema lens, and geometric index cards under warm orange lighting on black slate',
    description:
      'A Java-based desktop application designed to organize and manage movie information with a structured database system.',
    technologies: ['Java', 'Java Swing', 'SQLite', 'JDBC'],
  },
  {
    id: 'riscv-simulation',
    index: '03',
    title: 'RISC-V Simulation',
    tagline: 'Exploring the architecture behind computing.',
    year: '2025',
    image: import.meta.env.BASE_URL + 'assets/project_riscv_chip_1798740133789.jpg',
    alt: 'Macro photograph of a matte black microprocessor chip with subtle copper and orange PCB traces',
    description:
      'An exploration of RISC-V architecture and processor functionality through simulation and experimentation.',
    technologies: ['Computer Architecture', 'RISC-V', 'Simulation'],
  },
  {
    id: 'ir-obstacle-detection',
    index: '04',
    title: 'IR Obstacle Detection System',
    tagline: 'Detect. Respond. Alert.',
    year: '2025',
    image: import.meta.env.BASE_URL + 'assets/project_ir_stm32_1798740135237.jpg',
    alt: 'Macro view of an embedded microcontroller board with infrared proximity sensor and glowing orange indicator LED',
    description:
      'An embedded systems project that detects nearby obstacles using an infrared sensor and triggers an LED and buzzer alert through an STM32 microcontroller.',
    technologies: ['STM32', 'Embedded C', 'IR Sensor', 'Electronics'],
  },
];

export const ARCH_COLLAGE_ITEMS = [
  {
    id: 'arch-tablet',
    image: import.meta.env.BASE_URL + 'assets/arch_tablet_glow_1798739491958.jpg',
    alt: 'Minimalist tablet glowing warm orange in dark studio lighting',
    projectId: 'appointment-booking-platform',
    positionClass: 'lg:translate-y-24 lg:-rotate-[24deg]',
  },
  {
    id: 'arch-cinelog',
    image: import.meta.env.BASE_URL + 'assets/project_cinelog_cinema_1798740133881.jpg',
    alt: 'Cinelog film reel and cinema lens showcase',
    projectId: 'cinelog',
    positionClass: 'lg:translate-y-6 lg:-rotate-[12deg]',
  },
  {
    id: 'arch-booking',
    image: import.meta.env.BASE_URL + 'assets/project_appointment_platform_1798740132861.jpg',
    alt: 'Appointment booking platform dashboard preview',
    projectId: 'appointment-booking-platform',
    positionClass: 'lg:-translate-y-2 lg:-rotate-[3deg]',
  },
  {
    id: 'arch-riscv',
    image: import.meta.env.BASE_URL + 'assets/project_riscv_chip_1798740133789.jpg',
    alt: 'RISC-V processor architecture macro visual',
    projectId: 'riscv-simulation',
    positionClass: 'lg:-translate-y-2 lg:rotate-[3deg]',
  },
  {
    id: 'arch-ir',
    image: import.meta.env.BASE_URL + 'assets/project_ir_stm32_1798740135237.jpg',
    alt: 'STM32 IR obstacle detection sensor board',
    projectId: 'ir-obstacle-detection',
    positionClass: 'lg:translate-y-6 lg:rotate-[12deg]',
  },
  {
    id: 'arch-book',
    image: import.meta.env.BASE_URL + 'assets/arch_editorial_book_1798739490911.jpg',
    alt: 'Hardcover monograph book with burnt-orange bookmark slipcase',
    projectId: 'cinelog',
    positionClass: 'lg:translate-y-24 lg:rotate-[24deg]',
  },
];

export const CONTACT_DETAILS = [
  { label: 'Email', value: 'arjunkrishnaps06@gmail.com', href: 'mailto:arjunkrishnaps06@gmail.com' },
  { label: 'Instagram', value: '@ig.arjuuuhh', href: 'https://www.instagram.com/ig.arjuuuhh' },
  { label: 'GitHub', value: 'igarjuuuhh-a11y', href: 'https://github.com/igarjuuuhh-a11y' },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', href: '#top' },
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#work' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Socials',
    links: [
      { label: 'Instagram', href: '#contact' },
      { label: 'LinkedIn', href: '#contact' },
      { label: 'GitHub', href: '#contact' },
      { label: 'Email', href: '#contact' },
    ],
  },
];


