/* ==========================================================================
   All portfolio content in one place. Edit text here; the components only
   handle layout. Placeholders look like [DEMO_URL] (see README).
   ========================================================================== */

export const BASE = import.meta.env.BASE_URL;
export const img = (file) => `${BASE}assets/img/${file}`;

export const profile = {
  name: 'SASISEKAR R L',
  first: 'SASISEKAR',
  initials: 'R L',
  kicker: 'AI & BACKEND DEVELOPER',
  role: 'AI & Backend Developer · AI & Data Science Undergraduate',
  tagline: 'Building REST APIs with FastAPI and Django, and LLM applications with RAG, vector databases and speech-to-text.',
  typer: ['AI Developer', 'Backend Developer', 'FastAPI & Django', 'LLM & RAG Builder', 'Computer Vision Builder'],
  status: 'Open to software & AI/ML engineering roles',
  location: 'Tamil Nadu, India',
  coords: 'TAMIL NADU, IN — 11.1271° N, 78.6569° E',
  email: 'sasisekarsasi8@gmail.com',
  phone: '+91 99528 36291',
  phoneHref: 'tel:+919952836291',
  linkedin: 'https://www.linkedin.com/in/sasisekar049',
  github: 'https://github.com/SASISEKAR-049',
  resume: `${BASE}assets/resume.pdf`
};

export const nav = [
  { id: 'about', label: 'About', preview: img('portrait-600.webp') },
  { id: 'skills', label: 'Skills', preview: img('preview-skills.webp') },
  { id: 'projects', label: 'Projects', preview: img('project-smart-attendance-720.webp') },
  { id: 'experience', label: 'Experience', preview: img('preview-experience.webp') },
  { id: 'education', label: 'Education', preview: img('preview-education.webp') },
  { id: 'contact', label: 'Contact', preview: img('preview-contact.webp') }
];

export const about = {
  quote: '“I build intelligent systems that turn data into decisions.”',
  bio: 'I’m an AI and backend developer with four internships behind me, studying B.Tech Artificial Intelligence and Data Science at Stella Mary’s College of Engineering. I build REST APIs with FastAPI and Django, and LLM applications using RAG, vector databases and speech-to-text. I’m looking for software development and AI/ML engineering roles.',
  stats: [
    { label: 'CGPA', value: 7.3, decimals: 1 },
    { label: 'Internships', value: 4 },
    { label: 'Certifications', value: 3 },
    { label: 'Hackathon', value: 1 }
  ],
  interests: ['Backend Development', 'Artificial Intelligence & Machine Learning', 'Computer Vision', 'REST API Development', 'Full-Stack Web Development', 'Drone Automation & Robotics'],
  hobbies: ['Playing games', 'Coding', 'Exploring new tools']
};

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'SQL', 'Java (Basic)'] },
  { group: 'Backend', items: ['FastAPI', 'Django', 'Django REST Framework', 'Node.js', 'REST APIs'] },
  { group: 'Frontend', items: ['React', 'HTML', 'CSS', 'Tailwind CSS'] },
  { group: 'Artificial Intelligence', items: ['Machine Learning', 'LLMs', 'RAG', 'Prompt Engineering', 'Computer Vision', 'Whisper (Speech-to-Text)'] },
  { group: 'Libraries', items: ['Scikit-learn', 'OpenCV', 'NumPy', 'Pandas', 'Matplotlib'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'ChromaDB (Vector Database)'] },
  { group: 'Cloud', items: ['AWS (EC2)', 'Microsoft Azure (Virtual Machines)'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Linux', 'Bash / Shell Scripting', 'Microsoft Excel'] },
  { group: 'Core CS', items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'Computer Networks'] }
];

// Marquee rows: [text, style] where style is '' (outline), 'fill' or 'accent'
export const marquees = [
  { dir: -1, items: [['Python', ''], ['FastAPI', 'fill'], ['Django', ''], ['REST APIs', 'accent'], ['Node.js', ''], ['PostgreSQL', 'fill']] },
  { dir: 1, items: [['LLMs', 'fill'], ['RAG', ''], ['ChromaDB', 'accent'], ['Whisper', ''], ['OpenCV', 'fill'], ['Scikit-learn', '']] },
  { dir: -1, items: [['React', ''], ['Tailwind CSS', 'fill'], ['AWS', ''], ['Azure', 'accent'], ['Linux', ''], ['GitHub', 'fill']] }
];

export const project = {
  code: 'P—01',
  category: 'COMPUTER VISION / IoT',
  title: 'Smart Attendance System',
  intro: 'A real-time face recognition attendance system that automates attendance recording over a wireless camera module.',
  tags: ['Python', 'OpenCV', 'ESP32-CAM'],
  highlights: [
    'Developed real-time face recognition (Haar cascade + LBPH) on video streamed wirelessly from an ESP32-CAM, logging daily attendance.',
    'Reduced false matches using 5-frame confirmation and CLAHE lighting normalisation.'
  ],
  github: 'https://github.com/SASISEKAR-049/Smart-attendance-system',
  demo: '[DEMO_URL]',
  architecture: [
    { name: 'ESP32-CAM', sub: 'camera module' },
    { name: 'WI-FI', sub: 'wireless link' },
    { name: 'PYTHON / OPENCV', sub: 'server', hub: true },
    { name: 'FACE RECOGNITION', sub: 'detect + match' },
    { name: 'ATTENDANCE DB', sub: 'records' }
  ],
  pipeline: ['Capture', 'Detect', 'Recognize', 'Record']
};

// Cards after the featured project. image: assets/img/<image>-720|1086.avif|webp|jpg (16:10)
export const moreProjects = [
  {
    code: 'P—02', category: 'LLM / RAG', title: 'Resume Analyzer', subtitle: 'AI ATS Checker',
    image: 'project-resume-analyzer',
    alt: 'Resume Analyzer results page: an ATS score out of 100, semantic, keyword and formatting scores, and job requirements marked as matched, partial or missing',
    tags: ['FastAPI', 'RAG', 'ChromaDB', 'React'],
    points: [
      'Built a RAG pipeline that indexes resume sections in ChromaDB and retrieves evidence for each job requirement, classifying it as matched, partial or missing.',
      'Scored resumes on semantic match, keyword coverage (120+ skills) and 10 ATS formatting checks; generated grounded bullet rewrites with an LLM.'
    ],
    github: 'https://github.com/SASISEKAR-049/resume-analyzer'
  },
  {
    code: 'P—03', category: 'LLM / VOICE', title: 'GD Arena', subtitle: 'AI Group Discussion Practice',
    image: 'project-gd-arena',
    alt: 'GD Arena during a discussion: four AI participants and the user, with Priya speaking, a countdown timer, the microphone button and the live transcript',
    tags: ['React', 'Node.js', 'LLM', 'Whisper'],
    points: [
      'Built a voice-based group discussion simulator with 4 AI participants with distinct personalities who debate and invite the user to speak.',
      'Scored talk time, interruptions, filler words and relevance using Whisper transcription and LLM evaluation.'
    ],
    github: 'https://github.com/SASISEKAR-049/gd-arena'
  }
];

// Newest first. year is the large number on the card (the year it ended)
export const experience = [
  {
    year: 2026, period: 'APR 2025 — AUG 2026', role: 'Frontend Development Intern', org: 'Iniramsquare Private Limited', kind: 'INTERNSHIP',
    points: [
      'Built responsive pages and reusable components using React, JavaScript, HTML and CSS for desktop and mobile.',
      'Integrated REST APIs into React components to deliver dynamic, data-driven application features.'
    ]
  },
  {
    year: 2026, period: 'SEP 2025 — JUL 2026', role: 'Backend Developer Intern', org: 'Scopio (Student Startup)', kind: 'PART-TIME INTERNSHIP',
    points: [
      'Developed REST APIs using Django and Django REST Framework for the authentication, student management and course management modules.',
      'Collaborated with frontend developers to integrate backend services and deliver complete application features.'
    ]
  },
  {
    year: 2025, period: 'JAN 2025', role: 'Drone Development and Automation Intern', org: 'Entudio Private Limited', kind: 'INTERNSHIP', cert: '[CERT_LINK_2]',
    points: ['Automated drone flight operations, integrated sensors and conducted autonomous flight testing.']
  },
  {
    year: 2024, period: 'MAY 2024', role: 'Machine Learning Intern', org: 'GenLab IB', kind: 'INTERNSHIP', cert: '[CERT_LINK_1]',
    points: ['Developed and evaluated predictive machine learning models using Python and Scikit-learn.']
  }
];

export const education = [
  { years: '2023 — 2027', school: 'Stella Mary’s College of Engineering', degree: 'B.Tech, Artificial Intelligence & Data Science', score: 'CGPA 7.3/10', preview: 'CGPA 7.3 / 10' },
  { years: '2023', school: 'Sree Narayana Guru Matriculation Higher Secondary School', degree: 'HSC', score: '75%', preview: 'HSC · 75%' },
  { years: '2021', school: 'Sree Narayana Guru Matriculation Higher Secondary School', degree: 'SSLC', score: 'All Pass', preview: 'SSLC · All Pass' }
];

export const certifications = [
  { name: 'AWS Academy Graduate — Machine Learning for Natural Language Processing', issuer: 'AWS Academy', year: '2026' },
  { name: 'Azure AI Fundamentals', issuer: 'Microsoft', year: '2026' },
  { name: 'Python for Data Science', issuer: 'Infosys Springboard', year: '2023' }
];

export const achievements = [
  { text: 'Competed in a hackathon conducted at Kalasalingam University.', preview: 'Kalasalingam University' }
];
