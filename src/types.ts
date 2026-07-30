export type Language = 'pt' | 'en';

export type ThemeMode = 'dark' | 'light';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: {
    pt: string;
    en: string;
  };
  longDescription?: {
    pt: string;
    en: string;
  };
  category: 'fullstack' | 'frontend' | 'uiux' | 'ai' | 'mobile';
  tags: string[];
  image: string;
  screenshots?: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  features: {
    pt: string[];
    en: string[];
  };
  metrics?: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'softskills';
  level: number; // 0-100
  iconName: string;
  highlight?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: {
    pt: string;
    en: string;
  };
  period: string;
  location: string;
  type: 'full-time' | 'freelance' | 'contract' | 'education';
  description: {
    pt: string[];
    en: string[];
  };
  technologies: string[];
}

export interface Service {
  id: string;
  icon: string;
  title: {
    pt: string;
    en: string;
  };
  description: {
    pt: string;
    en: string;
  };
  benefits: {
    pt: string[];
    en: string[];
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  comment: {
    pt: string;
    en: string;
  };
  rating: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  budget?: string;
}
