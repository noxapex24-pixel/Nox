export interface Project {
  id: string;
  title: string;
  subtitle: string;
  status: 'LIVE PROJECT' | 'IN DEVELOPMENT' | 'CONCEPT';
  liveUrl: string;
  githubUrl?: string;
  description: string;
  longDescription?: string;
  category: 'WEBSITES' | 'CLIENT PROJECTS' | 'PERSONAL PROJECTS';
  tags: string[];
  featured: boolean;
  previewType: 'browser' | 'frame';
  imageUrl?: string;
  screenshotUrl?: string;
  themeColor?: string;
  features?: string[];
  challenge?: string;
  solution?: string;
}

export interface Service {
  number: string;
  title: string;
  description: string;
  iconName: string;
}

export interface SkillCategory {
  name: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
    popular?: boolean;
  }[];
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
  tagline: string;
}
