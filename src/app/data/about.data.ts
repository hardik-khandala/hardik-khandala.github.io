import { AboutFact } from '../core/models/about.model';

export const ABOUT_PROSE =
  'I earned my Information Technology engineering degree from LDRP Institute of Technology & Research in 2025. At Stridely Solutions, I architected InstaBuild360’s Python backend and voice agent; earlier at Radixweb, I built enterprise web apps in .NET Core and Angular.';

export const ABOUT_FACTS: AboutFact[] = [
  { label: 'Based',     value: 'Ahmedabad, India' },
  { label: 'Focus',     value: 'AI Agents & Backend Systems' },
  { label: 'Currently', value: 'Stridely Solutions' },
  { label: 'Open to',   value: 'Backend & AI Engineering Roles' },
];

export const SKILLS_PROSE =
  'I build backend services and agent pipelines in Python with FastAPI and LangChain, paired with Angular and TypeScript on the frontend or .NET Core for enterprise APIs. For state, caching, real-time transport, and hosting, I rely on Redis, SQL Server, WebSockets, and Azure.';

export const SKILLS_LIST = [
  'Python',
  'TypeScript',
  'FastAPI',
  'LangChain',
  'Angular',
  '.NET Core',
  'Redis',
  'SQL Server',
  'Azure',
  'WebSockets',
];
