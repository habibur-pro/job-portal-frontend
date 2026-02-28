import fs from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const jobsFile = path.join(dataDir, 'jobs.json')
const applicationsFile = path.join(dataDir, 'applications.json')

export interface Job {
  id: string
  title: string
  company: string
  category: string
  location: string
  salary: string
  description: string
  requirements: string[]
  type: string
  createdAt: string
}

export interface Application {
  id: string
  jobId: string
  name: string
  email: string
  resumeUrl: string
  coverNote: string
  createdAt: string
}

const defaultJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'Tech Corp',
    category: 'Engineering',
    location: 'San Francisco, USA',
    salary: '$120k - $150k',
    description: 'We are looking for an experienced Frontend Developer to join our team. You will be working on modern web applications using React and TypeScript.',
    requirements: ['5+ years experience', 'React expertise', 'TypeScript knowledge', 'REST API integration'],
    type: 'Full-time',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'UX/UI Designer',
    company: 'Design Studio',
    category: 'Design',
    location: 'New York, USA',
    salary: '$80k - $110k',
    description: 'Join our creative team to design beautiful user interfaces for mobile and web applications.',
    requirements: ['Portfolio required', 'Figma proficiency', 'Design system experience'],
    type: 'Full-time',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Sales Executive',
    company: 'Sales Pro Inc',
    category: 'Sales',
    location: 'London, UK',
    salary: '$70k - $90k',
    description: 'Drive revenue growth and build relationships with key clients. This is a fantastic opportunity for a motivated sales professional.',
    requirements: ['3+ years sales experience', 'CRM knowledge', 'Communication skills'],
    type: 'Full-time',
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Marketing Manager',
    company: 'Brand Marketing Co',
    category: 'Marketing',
    location: 'Los Angeles, USA',
    salary: '$85k - $120k',
    description: 'Lead marketing campaigns and strategy for our growing brand. Work with a talented marketing team.',
    requirements: ['5+ years marketing experience', 'Campaign management', 'Analytics knowledge'],
    type: 'Full-time',
    createdAt: new Date().toISOString()
  },
  {
    id: '5',
    title: 'Business Analyst',
    company: 'Business Solutions',
    category: 'Business',
    location: 'Chicago, USA',
    salary: '$75k - $100k',
    description: 'Analyze business requirements and provide solutions. Work with stakeholders to understand needs.',
    requirements: ['4+ years experience', 'Data analysis', 'SQL knowledge'],
    type: 'Full-time',
    createdAt: new Date().toISOString()
  },
  {
    id: '6',
    title: 'HR Specialist',
    company: 'People First',
    category: 'Human Resource',
    location: 'Boston, USA',
    salary: '$65k - $85k',
    description: 'Support HR operations and recruitment. Help build amazing teams.',
    requirements: ['3+ years HR experience', 'Recruitment skills', 'HRIS knowledge'],
    type: 'Full-time',
    createdAt: new Date().toISOString()
  },
  {
    id: '7',
    title: 'Full Stack Developer',
    company: 'Tech Solutions',
    category: 'Engineering',
    location: 'Remote',
    salary: '$100k - $140k',
    description: 'Build scalable applications across frontend and backend. Work with modern tech stack.',
    requirements: ['6+ years experience', 'Node.js and React', 'Database design', 'Cloud deployment'],
    type: 'Full-time',
    createdAt: new Date().toISOString()
  },
  {
    id: '8',
    title: 'Finance Analyst',
    company: 'Finance Plus',
    category: 'Finance',
    location: 'Toronto, Canada',
    salary: '$70k - $95k',
    description: 'Support financial planning and analysis. Work with Excel and financial models.',
    requirements: ['3+ years finance experience', 'Excel expert', 'Financial modeling'],
    type: 'Full-time',
    createdAt: new Date().toISOString()
  }
]

// Initialize data files
function initializeData() {
  if (!fs.existsSync(jobsFile)) {
    fs.writeFileSync(jobsFile, JSON.stringify(defaultJobs, null, 2))
  }
  if (!fs.existsSync(applicationsFile)) {
    fs.writeFileSync(applicationsFile, JSON.stringify([], null, 2))
  }
}

export function getAllJobs(): Job[] {
  initializeData()
  const data = fs.readFileSync(jobsFile, 'utf-8')
  return JSON.parse(data)
}

export function getJobById(id: string): Job | null {
  const jobs = getAllJobs()
  return jobs.find(job => job.id === id) || null
}

export function createJob(job: Omit<Job, 'id' | 'createdAt'>): Job {
  const jobs = getAllJobs()
  const newJob: Job = {
    ...job,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  }
  jobs.push(newJob)
  fs.writeFileSync(jobsFile, JSON.stringify(jobs, null, 2))
  return newJob
}

export function deleteJob(id: string): boolean {
  const jobs = getAllJobs()
  const filtered = jobs.filter(job => job.id !== id)
  if (filtered.length === jobs.length) return false
  fs.writeFileSync(jobsFile, JSON.stringify(filtered, null, 2))
  return true
}

export function getAllApplications(): Application[] {
  initializeData()
  const data = fs.readFileSync(applicationsFile, 'utf-8')
  return JSON.parse(data)
}

export function createApplication(application: Omit<Application, 'id' | 'createdAt'>): Application {
  const applications = getAllApplications()
  const newApp: Application = {
    ...application,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  }
  applications.push(newApp)
  fs.writeFileSync(applicationsFile, JSON.stringify(applications, null, 2))
  return newApp
}

export function getApplicationsByJobId(jobId: string): Application[] {
  const applications = getAllApplications()
  return applications.filter(app => app.jobId === jobId)
}
