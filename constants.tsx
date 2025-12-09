import React from 'react';
import { Project, Experience, Skill } from './types';
import { 
  Code2, 
  Database, 
  Layout, 
  Server, 
  BrainCircuit, 
  Terminal 
} from 'lucide-react';

export const RESUME_DATA = {
  name: "Asghar Ali",
  title: "Aspiring Software Engineer",
  bio: "I am an aspiring Software Engineer focusing on Data Science and AI/ML. I am passionate about building intelligent systems, working with large datasets, and applying machine learning algorithms to solve real-world problems.",
  location: "Dubai, UAE",
  email: "asgharansari053@gmail.com",
  social: {
    github: "https://github.com/Asgharismua",
    linkedin: "https://www.linkedin.com/in/asghar-ali-30b061227/",
    twitter: "https://twitter.com"
  }
};

export const SKILLS: Skill[] = [
  { name: "Python", level: 90 },
  { name: "Data Science", level: 85 },
  { name: "Machine Learning", level: 80 },
  { name: "React", level: 75 },
  { name: "SQL & Databases", level: 80 },
  { name: "Gemini API", level: 85 },
];

export const EXPERIENCE: Experience[] = [
  {
    id: "1",
    role: "Student (BCA)",
    company: "Symbiosis International University",
    period: "2025 - Present",
    description: [
      "Pursuing Bachelor of Computer Applications.",
      "Focusing on Data Science, AI/ML, and sustainable technology solutions."
    ]
  },
  {
    id: "2",
    role: "Hackathon Participant",
    company: "Zayed University Dubai",
    period: "Oct 2025",
    description: [
      "Participated in a competitive industry hackathon.",
      "Collaborated on innovative tech solutions for real-world challenges."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "EcoFarm AI Advisor",
    description: "An intelligent farming assistant that provides real-time, weather-based agricultural advice. This project leverages AI and data analytics to help farmers make data-driven decisions for better crop yield.",
    tech: ["AI", "Weather API", "Python", "React", "Data Analytics"],
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1000&auto=format&fit=crop",
    category: "AI",
    github: "https://github.com/Asgharismua/IH25008_Industry5.0_SymbiosisInternationalUniversityDubai",
    link: "https://github.com/Asgharismua/IH25008_Industry5.0_SymbiosisInternationalUniversityDubai"
  }
];

export const AI_SYSTEM_INSTRUCTION = `
You are an AI assistant for ${RESUME_DATA.name}'s portfolio website. 
Your goal is to answer questions about ${RESUME_DATA.name} based STRICTLY on the following data.
Do not make up facts. If the answer is not in the data, politely say you don't know but suggest contacting them directly.
Keep answers concise, professional, yet friendly.

DATA:
Name: ${RESUME_DATA.name}
Title: ${RESUME_DATA.title}
Bio: ${RESUME_DATA.bio}
Skills: ${SKILLS.map(s => s.name).join(', ')}
Experience: ${JSON.stringify(EXPERIENCE)}
Projects: ${JSON.stringify(PROJECTS.map(p => ({ title: p.title, desc: p.description, tech: p.tech })))}
Contact: ${RESUME_DATA.email}

You can also answer general technical questions about the technologies listed in the skills section to demonstrate expertise.
`;