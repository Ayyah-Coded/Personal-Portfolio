import { SiMongodb, SiNextdotjs, SiNodedotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";


export const skills = [
  { name: 'React.js', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
  { name: 'Typescript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
];

export const skillCategories = {
  'Frontend Development': [
    skills.find(s => s.name === 'Redux'),
    skills.find(s => s.name === 'Next.js'),
    skills.find(s => s.name === 'React.js'),
    skills.find(s => s.name === 'Javascript'),
    skills.find(s => s.name === 'Typescript'),
    skills.find(s => s.name === 'Tailwind CSS'),
  ].filter(Boolean),
  'Backend & APIs': [
    skills.find(s => s.name === 'Node.js'),
    skills.find(s => s.name === 'REST APIs'),
  ].filter(Boolean),
  'Tools & Others': [
    skills.find(s => s.name === 'Vite'),
    skills.find(s => s.name === 'Figma'),
    skills.find(s => s.name === 'Git & Github'),
    skills.find(s => s.name === 'Responsive Design'),
  ]
}


export const PERSONAL_INFO = {
  name: 'Yahaya H.',
  title: 'Full Stack Software Engineer',
  email: 'hayatullahiyahaya@gmail.com',
  location: 'Maitama, Abuja',
  tagline: '',
  resume: '/resume.pdf',
  bio: [
    ""
  ]
};

export const SOCIAL_LINKS = {
  github: '',
  linkedin: '',
  twitter: '',
};

export const STATS = [
  { label: 'Years Experience', value: '3+' },
  { label: 'Projects Completed', value: '20+' },
  { label: 'Technologies', value: '15+' },
  { label: 'Clients Satisfaction', value: '95%' },
];

export const ABOUT_STATS = [
  { label: 'Happy Clients', value: '20+' },
  { label: 'Code Commits', value: '30+' },
  { label: 'Github Stars', value: '100+' },
];

export const MY_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];