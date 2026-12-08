export interface ExperienceMilestone {
  id: string;
  type: 'work' | 'education';
  title: string;
  organization: string;
  location: string;
  period: string;
  badge?: string;
  metric?: string;
  status: 'completed' | 'latest';
  highlights: string[];
  tags: string[];
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  overview: string;
  fullDescription: string;
  features: string[];
  contribution: string;
  techStack: string[];
  previewImage: string;
  screenshots: ProjectScreenshot[];
  liveUrl?: string;
  githubUrl?: string;
  category: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  code: string;
  summary: string;
  skills: string[];
}

export const CANDIDATE = {
  firstName: 'SIVARAMAN',
  brandName: 'SIVARAMAN M.',
  fullName: 'Sivaraman M',
  heroTitle: 'JUNIOR SOFTWARE DEVELOPER',
  heroStack: 'FULL STACK • BACKEND ARCHITECTURE • DATABASES',
 
  role: 'FULL STACK DEVELOPER',
  degree: 'B.E. Computer Science and Engineering',
  cgpa: '7.2',
  location: 'Ariyalur / Chennai, India',
  contactLocation: 'Chennai / Ariyalur, India',
  phone: '+91 9342913781',
  email: 'sivaraman.official13@gmail.com',
  github: 'https://github.com/sivaraman192',
  githubHandle: 'github.com/sivaraman192',
  linkedin: 'https://www.linkedin.com/in/sivaramana13/',
  linkedinHandle: 'linkedin.com/in/sivaramana13',
  previousPortfolio: 'https://profolio-siva.netlify.app/',
  resumePath: '/resume/Sivaraman-M-Resume.pdf',
  portraitPath: '/images/sivaraman-portrait.jpg',
  languages: ['Tamil', 'English'],
  summary:
    'Results-driven Full Stack Developer with a B.E. in Computer Science and Engineering, skilled in building scalable web applications using React, Node.js, Express.js, Spring Boot, MongoDB, and MySQL. Experienced in developing end-to-end applications including AI-powered systems, healthcare platforms, resume builders, and community collaboration solutions.',
  extendedBio:
    'Built projects with advanced features such as real-time communication, QR attendance systems, analytics dashboards, AI recommendations, and responsive UI/UX. Strong in frontend development, API integration, database management, and problem-solving, with a passion for creating modern, user-focused digital solutions.',
  metrics: [
    { label: 'B.E. CSE CGPA', value: 7.2, decimals: 1, suffix: '', sub: '2022 – 2026' },
    { label: 'FLAGSHIP PROJECTS', value: 4, decimals: 0, suffix: '+', sub: 'FULL-STACK + AI' },
    { label: 'INTERNSHIPS', value: 3, decimals: 0, suffix: '', sub: 'INDUSTRY ROLES' },
  ],
};

export const TIMELINE_MILESTONES: ExperienceMilestone[] = [
  {
    id: 'edu-rajavignesh',
    type: 'education',
    title: 'Higher Secondary Education',
    organization: 'Rajavignesh Higher Secondary School',
    location: 'Melamathur, Perambalur',
    period: '2020 – 2022',
    badge: 'HIGHER SECONDARY',
    metric: 'Score: 75%',
    status: 'completed',
    highlights: [
      'Completed Higher Secondary Education with 75% aggregate score.',
      'Developed foundational analytical, mathematical, and programming problem-solving skills.',
    ],
    tags: ['Higher Secondary', 'Mathematics', 'Analytical Foundations'],
  },
  {
    id: 'edu-psvpec',
    type: 'education',
    title: 'B.E. Computer Science and Engineering',
    organization: 'Prince Shri Venkateshwara Padmavathy Engineering College',
    location: 'Ponmar, Chennai',
    period: '2022 – 2026',
    badge: 'UNDERGRADUATE DEGREE',
    metric: 'CGPA: 7.0',
    status: 'latest',
    highlights: [
      'Pursuing Bachelor of Engineering in Computer Science and Engineering with a 7.0 CGPA.',
      'Built production-oriented full-stack web applications across MERN and Java Spring Boot stacks.',
      'Focused on software engineering, RESTful system design, database architecture, and AI integrations.',
    ],
    tags: ['Computer Science', 'Software Engineering', 'DBMS', 'Web Systems'],
  },
  {
    id: 'exp-cognifyz',
    type: 'work',
    title: 'Web Developer (Remote)',
    organization: 'Cognifyz Technologies',
    location: 'Maharashtra',
    period: 'Jul 2025 – Aug 2025',
    badge: 'WEB ENGINEERING',
    status: 'completed',
    highlights: [
      'Designed and developed responsive web interfaces using HTML, CSS, and JavaScript.',
      'Converted design requirements into clean, scalable, and reusable frontend components.',
      'Improved website performance, rendering speed, and user accessibility.',
      'Participated in debugging, testing, and optimization of web applications.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Accessibility', 'Performance'],
  },
  {
    id: 'exp-turingoo',
    type: 'work',
    title: 'Web Developer',
    organization: 'Turingoo',
    location: 'Chennai',
    period: 'Aug 2025 – Oct 2025',
    badge: 'FRONTEND & UI',
    status: 'completed',
    highlights: [
      'Developed responsive web applications using HTML, CSS, JavaScript, and React.',
      'Built user-friendly interfaces with modern UI design and smooth navigation for better user experience.',
      'Improved website responsiveness and cross-device compatibility across desktop and mobile platforms.',
      'Collaborated with team members to deliver scalable and maintainable frontend solutions.',
    ],
    tags: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Cross-Device UI'],
  },
  {
    id: 'exp-bigsibucks',
    type: 'work',
    title: 'Full Stack Developer',
    organization: 'BIG-SI-BUCKS Innovation PVT Ltd',
    location: 'Chennai',
    period: 'Mar 2026 – May 2026',
    badge: 'FULL STACK INTERNSHIP',
    status: 'latest',
    highlights: [
      'Developed full-stack web applications using HTML, CSS, JavaScript, and React.',
      'Assisted in frontend and backend development with REST API integration and database connectivity.',
      'Worked on debugging, performance optimization, and feature enhancement tasks.',
      'Collaborated with the development team to deliver project requirements in an agile workflow.',
    ],
    tags: ['React', 'JavaScript', 'REST APIs', 'Database Connectivity', 'Agile'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-community-event',
    code: 'PRJ // 01',
    title: 'Community-Based Event Planning & Collaboration Platform',
    subtitle: 'Real-Time Multi-Role Event Ecosystem with AI Recommendations',
    category: 'REAL-TIME + AI PLATFORM',
    overview:
      'A full-stack community event management platform uniting organizers, volunteers, admins, and attendees with real-time chat, QR attendance verification, geolocation, and AI recommendations.',
    fullDescription:
      'Designed and engineered an end-to-end collaborative event platform supporting four distinct role tiers (Admin, Organizer, Volunteer, and Participant). The system combines secure JWT role guards, Socket.io real-time communication channels, Google Maps venue tracking, automated QR check-in validation, an organizer analytics dashboard, and an AI-powered event recommendation engine to drive higher community participation.',
    features: [
      'Role-based access control across Admin, Organizer, Volunteer, and Participants.',
      'Event creation, volunteer coordination, and QR-code attendance verification.',
      'Real-time event chat rooms powered by Socket.io.',
      'Google Maps API integration for live venue & event location tracking.',
      'Analytics dashboard for participation insights and AI-powered event recommendations.',
    ],
    contribution:
      'Architected the full-stack MERN application, implemented JWT authentication & four-tier RBAC middleware, wired Socket.io real-time chat, integrated Google Maps & QR attendance flows, and built the analytics and AI recommendation modules.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.io',
      'Google Maps API',
      'QR Code Integration',
      'JWT',
    ],
    previewImage: '/images/projects/community-events.svg',
    screenshots: [
      {
        src: '/images/projects/community-events.svg',
        caption: 'Live event map, Socket.io chat feed, QR check-in scanner & engagement analytics',
      },
    ],
    liveUrl: 'https://events-loch.onrender.com',
    githubUrl: 'https://github.com/sivaraman192',
  },
  {
    id: 'proj-healthsync',
    code: 'PRJ // 02',
    title: 'HealthSync',
    subtitle: 'Enterprise Healthcare Appointment & Patient Record Management',
    category: 'ENTERPRISE JAVA + CLOUD',
    overview:
      'A scalable healthcare management platform powered by Java Spring Boot and MySQL for streamlined patient registration, doctor appointment booking, and live status tracking.',
    fullDescription:
      'Built a clinical service platform engineered around reliable relational data handling with Spring Boot and MySQL, paired with a responsive React.js frontend and Google Cloud Platform deployment. Patients can register securely, schedule doctor appointments without slot collisions, and track appointment progress through clean RESTful workflows.',
    features: [
      'Secure Spring Boot REST API services backed by normalized MySQL schemas.',
      'Patient onboarding & clinical record management modules.',
      'Doctor appointment booking and real-time appointment tracking workflows.',
      'Responsive, accessible clinical UI built with React.js for fast service navigation.',
    ],
    contribution:
      'Developed the Java Spring Boot backend services and MySQL database layer, designed REST API contracts for patient & appointment lifecycle management, and connected the responsive React frontend on Google Cloud Platform.',
    techStack: [
      'Spring Boot',
      'Java',
      'MySQL',
      'React.js',
      'Google Cloud Platform',
      'REST API',
    ],
    previewImage: '/images/projects/healthsync.svg',
    screenshots: [
      {
        src: '/images/projects/healthsync.svg',
        caption: 'Patient queue metrics, doctor appointment scheduler & clinical REST telemetry',
      },
    ],
    liveUrl: 'https://healthsync-2026.netlify.app/',
    githubUrl: 'https://github.com/sivaraman192',
  },
  {
    id: 'proj-ai-resume',
    code: 'PRJ // 03',
    title: 'AI Resume Builder',
    subtitle: 'ATS-Friendly Resume Engineering Studio with Scoring & PDF Export',
    category: 'AI PRODUCTIVITY SUITE',
    overview:
      'A full-stack AI-powered resume creation studio featuring ATS-compliant templates, real-time live document preview, automated scoring, AI skill recommendations, and instant PDF export.',
    fullDescription:
      'Engineered an interactive resume builder with React, Vite, and Tailwind CSS backed by Node.js, Express.js, and MongoDB. Users authenticate securely via JWT to manage saved resumes, inspect instant live previews while editing, receive automated ATS resume scores with AI-assisted summary and skill recommendations, and export clean PDFs via jsPDF.',
    features: [
      'ATS-friendly templates paired with instantaneous split-pane live preview.',
      'JWT authentication and MongoDB persistence for managing multiple resumes.',
      'Automated resume scoring and AI-powered skill & summary optimization suggestions.',
      'Client-side high-fidelity PDF generation powered by jsPDF.',
    ],
    contribution:
      'Built the responsive React + Tailwind split-editor UI, implemented JWT-protected Express/MongoDB resume persistence, integrated jsPDF export pipelines, and engineered the resume scoring & AI suggestion flows.',
    techStack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Authentication',
      'jsPDF',
    ],
    previewImage: '/images/projects/ai-resume-builder.svg',
    screenshots: [
      {
        src: '/images/projects/ai-resume-builder.svg',
        caption: 'ATS score analyzer, AI skill suggestion cards & live document preview with jsPDF export',
      },
    ],
    liveUrl: 'https://ai-resume-build-orpin.vercel.app/',
    githubUrl: 'https://github.com/sivaraman192',
  },
  {
    id: 'proj-careerconnect',
    code: 'PRJ // 04',
    title: 'CareerConnect – Full Stack Job Portal',
    subtitle: 'Three-Tier Recruitment Ecosystem for Seekers, Recruiters & Admins',
    category: 'FULL-STACK MARKETPLACE',
    overview:
      'A full-stack recruitment platform connecting job seekers, recruiters, and platform administrators with filtered job discovery, application pipeline tracking, and role-based dashboards.',
    fullDescription:
      'Constructed a comprehensive three-role hiring ecosystem using React, Vite, Tailwind CSS, Node.js, Express.js, and MongoDB. Job seekers build profiles and filter open opportunities, recruiters publish listings and manage candidate pipelines from dedicated dashboards, and administrators oversee platform governance through secure JWT-authenticated APIs consumed via Axios.',
    features: [
      'Three-tier role-based authentication for Job Seekers, Recruiters, and Admins.',
      'Multi-criteria filtered job search and job seeker profile management.',
      'Recruiter job posting management and candidate application pipeline tracking.',
      'Admin-level platform governance and responsive cross-device UI with Axios.',
    ],
    contribution:
      'Designed the MongoDB schemas and Express REST endpoints, implemented role-guarded JWT auth, built filtered search and application pipeline state flows with Axios, and crafted the responsive Tailwind UI.',
    techStack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Authentication',
      'Axios',
    ],
    previewImage: '/images/projects/careerconnect.svg',
    screenshots: [
      {
        src: '/images/projects/careerconnect.svg',
        caption: 'Role switcher, filtered job search, candidate pipeline & recruiter governance panel',
      },
    ],
    liveUrl: 'https://careerprotal.netlify.app/',
    githubUrl: 'https://github.com/sivaraman192',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    code: 'SYS.01',
    summary: 'Core typed and scripting languages for application and web logic.',
    skills: ['Python', 'Java', 'JavaScript (ES6)', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    code: 'SYS.02',
    summary: 'Component-driven responsive UI frameworks and styling toolkits.',
    skills: ['React.js', 'Tailwind CSS', 'Bootstrap', 'Vite', 'Responsive Web Design'],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    code: 'SYS.03',
    summary: 'Scalable server runtimes, REST APIs, real-time sockets, and auth guards.',
    skills: [
      'Node.js',
      'Express.js',
      'Spring Boot',
      'REST API Integration',
      'Socket.io',
      'JWT Auth',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    code: 'SYS.04',
    summary: 'Document and relational persistence systems for production data models.',
    skills: ['MongoDB Atlas', 'MySQL'],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    code: 'SYS.05',
    summary: 'Cloud application hosting and collaborative version-control tooling.',
    skills: ['Google Cloud Platform', 'Git', 'GitHub'],
  },
  {
    id: 'core',
    label: 'Core Computer Science',
    code: 'SYS.06',
    summary: 'Architectural fundamentals, security patterns, and system capabilities.',
    skills: [
      'Role-Based Access Control',
      'QR Attendance Systems',
      'AI Recommendations',
      'Analytics Dashboards',
      'Agile Workflow',
      'Debugging & Optimization',
    ],
  },
];
