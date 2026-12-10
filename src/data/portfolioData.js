import lohithPortrait from '../assets/lohith-transparent.png';

/**
 * Central portfolio content configuration for Yerrani Lohith.
 */

export const PROFILE = {
  name: 'Yerrani Lohith',
  initials: 'YL',
  role: 'Full Stack Developer',
  location: 'Kadapa, Andhra Pradesh',
  email: 'ylohithyadhav@gmail.com',
  githubUrl: 'https://github.com/ylohithyadhav',
  linkedinUrl: 'https://www.linkedin.com/in/yerrani-lohith-b28976358',
  portraitSrc: lohithPortrait,
  headline:
    'Building responsive web interfaces and scalable full stack applications with clean architecture.',
  resumeSummary:
    'Full Stack Developer and final-year B.Tech Computer Science & Engineering student at KSRM College of Engineering, Kadapa (2023–2027, CGPA: 8.69 / 10). Skilled in Python, C, JavaScript, TypeScript, React.js, HTML, CSS, REST APIs, MySQL, Firebase, and machine learning tools including Scikit-learn, LightGBM, Pandas, and NumPy, with hands-on experience building EnergiSense AI, RansomShield AI, EventEase, and HireMe Job Portal.',
  aboutParagraphs: [
    'I am Yerrani Lohith, a Full Stack Developer and final-year B.Tech Computer Science & Engineering student at KSRM College of Engineering, Kadapa (2023–2027, CGPA 8.69 / 10).',
    'I build end-to-end web and data-driven applications using Python, C, JavaScript, TypeScript, React.js, HTML, and CSS alongside REST APIs, MySQL, Firebase, and machine learning workflows with Scikit-learn, LightGBM, Random Forest, Extra Trees, Pandas, and NumPy.',
    'Through developing real-world projects such as EnergiSense AI, RansomShield AI, EventEase, and HireMe Job Portal, I continue sharpening my engineering fundamentals and problem-solving skills. I am actively looking for software development roles and internships where I can contribute to production software and grow as an engineer.',
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_GROUPS = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core programming languages for software development and problem solving.',
    items: ['Python', 'C', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Responsive, component-driven web interfaces and typed UI development.',
    items: ['HTML', 'CSS', 'React.js', 'TypeScript'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side fundamentals and RESTful API integration.',
    items: ['Python fundamentals', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational data modeling and cloud-backed real-time storage.',
    items: ['MySQL', 'Firebase'],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'Supervised modeling, ensemble methods, and data analysis libraries.',
    items: ['LightGBM', 'Random Forest', 'Extra Trees', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Version control, editors, cloud hosting, and AI-assisted development.',
    items: ['Git', 'GitHub', 'VS Code', 'Firebase', 'Render', 'AWS', 'Google Antigravity'],
  },
];

export const EDUCATION = [
  {
    id: 'btech-cse',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'KSRM College of Engineering',
    location: 'Kadapa, Andhra Pradesh',
    period: '2023–2027',
    scoreLabel: 'CGPA: 8.69 / 10',
    status: 'Awaiting Results',
    summary:
      'Studying core computer science foundations including data structures, algorithms, database management systems, operating systems, and full stack web engineering.',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate',
    institution: 'St. Joseph Junior College',
    location: 'Kadapa, Andhra Pradesh',
    period: '',
    scoreLabel: 'Percentage: 93.1%',
    status: '',
    summary: '',
  },
  {
    id: 'class-x',
    degree: 'Class X',
    institution: 'Pavan Concept School',
    location: 'Kadapa, Andhra Pradesh',
    period: '',
    scoreLabel: 'Percentage: 98%',
    status: '',
    summary: '',
  },
];

export const RESUME_EDUCATION = [
  {
    id: 'btech-cse',
    title: 'B.Tech – Computer Science and Engineering',
    scoreLabel: 'CGPA: 8.69 / 10',
    yearLabel: '2023–2027',
    subtitle: 'KSRM College of Engineering, Kadapa • Latest Semester Status: Awaiting Results',
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    scoreLabel: 'Percentage: 93.1%',
    yearLabel: '',
    subtitle: 'St. Joseph Junior College, Kadapa',
  },
  {
    id: 'class-x',
    title: 'Class X',
    scoreLabel: 'Percentage: 98%',
    yearLabel: '',
    subtitle: 'Pavan Concept School, Kadapa',
  },
];

/**
 * Project cards strictly preserve verified titles without fabricated links or features.
 */
export const PROJECTS = [
  {
    id: 'energisense-ai',
    number: '01',
    title: 'EnergiSense AI',
    category: 'Smart Energy',
    description:
      'Smart energy web application with live deployment and source repository available for review.',
    technologies: [],
    githubUrl: 'https://github.com/ylohithyadhav/EnergiSense-AI',
    liveUrl: 'https://energisense-ai.web.app/',
  },
  {
    id: 'ransomshield-ai',
    number: '02',
    title: 'RansomShield AI',
    category: 'Security Software',
    description:
      'Security software web application with live deployment and source repository available for review.',
    technologies: [],
    githubUrl: 'https://github.com/ylohithyadhav/RansomShield-AI',
    liveUrl: 'https://ransomshield-ai-ad2e5.web.app/',
  },
  {
    id: 'eventease',
    number: '03',
    title: 'EventEase',
    category: 'Web Application',
    description: 'Event management web application built with Java and Spring Boot.',
    technologies: ['Java', 'Spring Boot'],
    githubUrl: 'https://github.com/ylohithyadhav/EventEase',
    liveUrl: 'https://event-ease-smoky.vercel.app/',
  },
  {
    id: 'hireme-job-portal',
    number: '04',
    title: 'HireMe Job Portal',
    category: 'Full Stack Platform',
    description: 'Full stack job portal application built with Java and Spring Boot.',
    technologies: ['Java', 'Spring Boot'],
    githubUrl: '',
    liveUrl: '',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'beulix-snowflake',
    title: 'Data Analytics with Snowflake',
    issuer: 'Beulix Solutions',
    category: 'Course Completion',
    details: [
      { label: 'Duration', value: '18 May 2026 – 11 July 2026' },
      { label: 'Certificate No.', value: 'BS/INT/2026/0103' },
    ],
    verificationUrl: '',
  },
  {
    id: 'infosys-python',
    title: 'Basics of Python',
    issuer: 'Infosys Springboard',
    category: 'Course Completion',
    details: [
      { label: 'Completion Date', value: '30 December 2025' },
      { label: 'Issued Date', value: '30 December 2025' },
    ],
    verificationUrl: 'https://verify.onwingspan.com',
  },
  {
    id: 'prepinsta-python',
    title: 'Python Course',
    issuer: 'PrepInsta',
    category: 'Course Completion',
    details: [],
    verificationUrl: '',
  },
  {
    id: 'deloitte-data-analytics',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    category: 'Course Completion',
    details: [],
    verificationUrl: '',
  },
  {
    id: 'tata-genai-analytics',
    title: 'Generative AI-Powered Data Analytics Job Simulation',
    issuer: 'TATA',
    category: 'Course Completion',
    details: [],
    verificationUrl: '',
  },
];
