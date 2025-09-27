export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  technologies: string[]
  tags: string[]
  image: string
  github?: string
  demo?: string
  featured: boolean
}

export interface Experience {
  id: string
  company: string
  role: string
  duration: string
  description: string
  technologies: string[]
}

export interface Skill {
  name: string
  level: number
  category: 'ML' | 'Cloud' | 'Data' | 'Frontend' | 'Backend'
}

export interface BlogPost {
  id: string
  title: string
  abstract: string
  keywords: string[]
  date: string
  readTime: string
  slug: string
}

export interface PersonalInfo {
  name: string
  title: string
  role: string
  bio: string
  bioVariations?: string[]
  location: string
  email: string
  github: string
  linkedin: string
  twitter?: string
}

export interface PortfolioData {
  personal: PersonalInfo
  projects: Project[]
  experience: Experience[]
  skills: Skill[]
  blog: BlogPost[]
}