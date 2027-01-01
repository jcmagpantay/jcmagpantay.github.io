import type { Link } from '../lib/links';

interface Project {
  title: string;
  meta: string;
  text: string;
  links?: Link[];
}

export const projects: Project[] = [
  {
    title: 'Tiwala',
    meta: 'Stage 2, APRU Tech Policy Hackathon (Jul 2025)',
    text: 'Co-authored a policy brief diagnosing systemic barriers in Southeast Asian digital finance and proposing AI-driven interventions for inclusive microlending.',
  },
  {
    title: 'SiLab',
    meta: '3rd Place of 100+ teams, BPI DATA Wave (Sep 2025)',
    text: 'Engineered a fintech product-innovation sandbox for traditional banking systems, iterated with BPI industry mentors.',
  },
  {
    title: 'BULSA',
    meta: '3rd Place of 100+ teams, DOST IV-A Hack4AProgress (Aug 2025)',
    text: "Built a local government budget intelligence dashboard (Next.js, FastAPI, MongoDB) and presented at DOST's Smart & Sustainable Communities Conference.",
  },
  {
    title: 'TULAY',
    meta: '2nd Place, Hack-A-Street Challenge (Jan 2025)',
    text: 'Built an AI-driven GIS platform (Next.js, MongoDB) helping urban planners evaluate pedestrian well-being.',
  },
];
