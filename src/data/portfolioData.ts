import { Project, Service, SkillCategory, ContactInfo } from '../types';
import shineScienceImg from '../assets/images/shine_science_academy_preview_1786720875549.jpg';
import crustPizzaImg from '../assets/images/the_crust_pizza_preview_1786720890440.jpg';

export const INITIAL_CONTACT_INFO: ContactInfo = {
  email: 'noxapex24@gmail.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  tagline: 'CODE. BUILD. ELEVATE.',
};

export const INITIAL_SERVICES: Service[] = [
  {
    number: '01',
    title: 'WEB DEVELOPMENT',
    description: 'Responsive, modern websites built with clean structure, usability, and performance in mind.',
    iconName: 'Code2',
  },
  {
    number: '02',
    title: 'UI / UX',
    description: 'Modern interfaces with strong visual hierarchy, intuitive interactions, and distinctive visual identity.',
    iconName: 'Layout',
  },
  {
    number: '03',
    title: 'DIGITAL SOLUTIONS',
    description: 'Turning ideas and concepts into functional digital products and experiences.',
    iconName: 'Cpu',
  },
];

export const INITIAL_SKILLS: SkillCategory[] = [
  {
    name: 'Core Technologies',
    skills: [
      { name: 'HTML5', popular: true },
      { name: 'CSS3', popular: true },
      { name: 'JavaScript', popular: true },
      { name: 'Responsive Web Design', popular: true },
      { name: 'UI / UX', popular: true },
      { name: 'Git & GitHub', popular: true },
      { name: 'Web Performance', popular: true },
      { name: 'Creative Development', popular: true },
    ],
  },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'shine-science-academy',
    title: 'Shine Science Academy',
    subtitle: 'Educational Institution Platform',
    status: 'LIVE PROJECT',
    liveUrl: 'https://shine-science-academy.vercel.app/',
    description: 'A modern educational website created for Shine Science Academy, designed to present the academy and its educational offerings through a clean and engaging digital experience.',
    longDescription: 'Shine Science Academy is built with a focus on student accessibility, clear course communication, and intuitive navigation. The platform presents academic curricula, admissions details, and institutional highlights through a responsive digital layout.',
    category: 'CLIENT PROJECTS',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design', 'UI / UX'],
    featured: true,
    previewType: 'browser',
    imageUrl: shineScienceImg,
    screenshotUrl: shineScienceImg,
    themeColor: '#00d2ff',
    features: [
      'Responsive Mobile-First Architecture',
      'Clean Course & Program Presentation',
      'Fast Load Speeds & Optimized Assets',
      'Interactive Contact & Inquiry Gateway'
    ],
    challenge: 'Designing an intuitive structure for students and parents to discover course information rapidly without visual fatigue.',
    solution: 'Engineered a modern layout hierarchy with clear visual sectioning, high contrast typography, and frictionless inquiry pathways.'
  },
  {
    id: 'crust-pizza-kharian',
    title: 'Crust Pizza Kharian',
    subtitle: 'Restaurant & Dining Experience',
    status: 'LIVE PROJECT',
    liveUrl: 'https://crustpizzakharian.vercel.app/',
    description: 'A modern restaurant website created for Crust Pizza Kharian, focused on presenting the brand, menu, and customer experience through an engaging digital interface.',
    longDescription: 'Crust Pizza Kharian delivers a rich culinary visual identity through a sleek web interface. Designed to highlight gourmet menu offerings, brand atmosphere, and location details with fluid mobile interactions.',
    category: 'CLIENT PROJECTS',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'UI / UX', 'Web Performance'],
    featured: true,
    previewType: 'browser',
    imageUrl: crustPizzaImg,
    screenshotUrl: crustPizzaImg,
    themeColor: '#ff5e00',
    features: [
      'Visual Gourmet Menu Showcase',
      'Location & Operating Hours Section',
      'Frictionless Mobile Dining Experience',
      'Custom Food Brand Visual Styling'
    ],
    challenge: 'Creating a high-impact digital presence for a food brand that highlights freshness and menu offerings smoothly on any screen size.',
    solution: 'Constructed an immersive, appetite-stimulating layout with rapid menu scanning and direct order contact integration.'
  }
];
