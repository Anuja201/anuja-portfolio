export const profile = {
  name: 'Anuja Vijay Herwade',
  email: 'anujaherwade31@gmail.com',
  github: 'https://github.com/Anuja201',
  linkedin: 'https://linkedin.com/in/anuja-herwade-a23346320',
  resume: '/anuja-herwade-resume.pdf',
  location: 'Ichalkaranji, Maharashtra, India',
}

export const navLinks = [
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
]

export const highlights = ['8.8 CGPA in AI & DS', '2 Tech Internships', 'Full-Stack + AI Systems']

export type SkillGroupId = 'languages' | 'frontend' | 'backend' | 'ai' | 'data' | 'tools'

export const skillGroups: { id: SkillGroupId; label: string; items: string[] }[] = [
  { id: 'languages', label: 'Languages', items: ['Python', 'Java', 'JavaScript', 'C', 'C#'] },
  { id: 'frontend', label: 'Frontend', items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  {
    id: 'backend',
    label: 'Backend & APIs',
    items: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'REST APIs', 'JWT Auth'],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    items: ['OCR Extraction', 'Machine Learning', 'Workflow Automation', 'AI Code Review'],
  },
  { id: 'data', label: 'Databases & Cloud', items: ['MySQL', 'MongoDB', 'SQL', 'AWS S3'] },
  { id: 'tools', label: 'Tools', items: ['Docker', 'Git', 'GitHub', 'Postman'] },
]

export type ProjectId = 'expenza' | 'cloud-storage' | 'devpulse'

export type Project = {
  id: ProjectId
  title: string
  tagline: string
  summary: string
  stack: string[]
  image: string
  previewUrl: string
  live?: string
  github: string
}

export const projects: Project[] = [
  {
    id: 'expenza',
    title: 'Expenza',
    tagline: 'AI-Powered Financial Document Intelligence',
    summary:
      'Automated invoice & receipt processing platform combining OCR data extraction with ML-based expense categorization to eliminate manual entry.',
    stack: ['Python', 'Flask', 'MySQL', 'OCR', 'Machine Learning', 'REST APIs'],
    image: '/images/Expenza.png',
    previewUrl: 'expenza.app/dashboard',
    live: 'https://ai-invoice-expense-manager-two.vercel.app',
    github: 'https://github.com/Anuja201',
  },
  {
    id: 'cloud-storage',
    title: 'Smart AI-Powered Cloud File Storage',
    tagline: 'Secure Cloud Vault',
    summary:
      'Secure cloud storage web app featuring FastAPI REST endpoints, MongoDB metadata indexing, and direct-to-cloud AWS S3 presigned URL transfers.',
    stack: ['React', 'FastAPI', 'MongoDB', 'AWS S3', 'JavaScript'],
    image: '/images/cloud-storage.png',
    previewUrl: 'vault.cloud/files',
    github: 'https://github.com/Anuja201',
  },
  {
    id: 'devpulse',
    title: 'DevPulse',
    tagline: 'AI-Powered Developer Platform',
    summary:
      'Full-stack developer workspace with JWT authentication, MongoDB snippet persistence, and AI-assisted code quality & bug analysis.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AI Review'],
    image: '/images/devpulse.png',
    previewUrl: 'devpulse.dev/review',
    github: 'https://github.com/Anuja201',
  },
]

export const experience = [
  {
    role: 'AI Intern',
    company: 'Internmo Pvt. Ltd.',
    period: 'Aug 2026 – Nov 2026',
    points: [
      'Completed a 3-month intensive internship focused on Artificial Intelligence.',
      'Built practical, project-oriented AI workflows and applied machine learning concepts to real-world problem statements.',
    ],
  },
  {
    role: 'Python Web Programming Intern',
    company: 'SunBeam Infotech, Pune',
    period: 'Dec 2025 – Jan 2026',
    points: [
      'Developed modular Flask web applications and RESTful APIs with clean backend architecture.',
      'Implemented JWT-based authentication, CRUD workflows, and database operations.',
      'Tested and debugged API endpoints using Postman to validate end-to-end reliability.',
    ],
  },
]

export const achievements = [
  {
    title: 'CODEKSHETRA Hackathon',
    year: '2026',
    issuer: "D.K.T.E. Society's Textile & Engineering Institute",
    note: 'Built and pitched an engineering prototype under competitive hackathon constraints.',
    kind: 'Hackathon',
  },
  { title: 'Python Full Stack Developer', year: '2025', issuer: 'AICTE EduSkills', kind: 'Certification' },
  { title: 'Introduction to Artificial Intelligence', year: '2024', issuer: 'IBM SkillsBuild', kind: 'Certification' },
  { title: 'SQL (Basic)', year: '2024', issuer: 'HackerRank', kind: 'Certification' },
]
