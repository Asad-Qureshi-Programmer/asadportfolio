import {
  SiClerk,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { Boxes, Code, Database, GitPullRequest, KeyRound, Plug, ShieldCheck } from 'lucide-react'

const ACCENT = '#ffd166'

const techs = {
  React: { Icon: SiReact, color: '#61dafb' },
  'Next.js': { Icon: SiNextdotjs, color: '#f5f5f5' },
  JavaScript: { Icon: SiJavascript, color: '#f7df1e' },
  TypeScript: { Icon: SiTypescript, color: '#3b82f6' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38bdf8' },
  HTML5: { Icon: SiHtml5, color: '#f06529' },
  CSS: { Icon: SiCss, color: '#2d9cdb' },
  Zustand: { Icon: Boxes, color: ACCENT },
  'Node.js': { Icon: SiNodedotjs, color: '#7ed957' },
  Express: { Icon: SiExpress, color: '#e5e7eb' },
  MongoDB: { Icon: SiMongodb, color: '#4ade80' },
  Mongoose: { Icon: SiMongoose, color: '#f87171' },
  SQL: { Icon: SiPostgresql, color: '#60a5fa' },
  'REST APIs': { Icon: Plug, color: ACCENT },
  WebSockets: { Icon: SiSocketdotio, color: '#e5e7eb' },
  JWT: { Icon: SiJsonwebtokens, color: '#fb5b8c' },
  Clerk: { Icon: SiClerk, color: '#a78bfa' },
  Joi: { Icon: ShieldCheck, color: ACCENT },
  'Role-based access': { Icon: KeyRound, color: ACCENT },
  'Server-side checks': { Icon: ShieldCheck, color: ACCENT },
  Git: { Icon: SiGit, color: '#f97350' },
  GitHub: { Icon: SiGithub, color: '#e5e7eb' },
  Postman: { Icon: SiPostman, color: '#ff8a5c' },
  Jira: { Icon: SiJira, color: '#4c9aff' },
  'Pull request reviews': { Icon: GitPullRequest, color: '#4ade80' },
  'C++': { Icon: SiCplusplus, color: '#659ad2' },
  'Object-oriented programming': { Icon: Boxes, color: ACCENT },
  DBMS: { Icon: Database, color: ACCENT },
  'Gemini API': { Icon: SiGooglegemini, color: '#8e75ff' },
}

export function getTech(name) {
  return techs[name] ?? { Icon: Code, color: ACCENT }
}
