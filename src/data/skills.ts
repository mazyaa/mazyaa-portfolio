import type { Skill } from "@/types/skill";

export const skills: Skill[] = [
  { name: "Next.js", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "HTML/CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "Prisma", category: "backend" },
  { name: "Git", category: "tools" },
  { name: "VS Code", category: "tools" },
  { name: "Figma", category: "design" },
  { name: "Responsive Design", category: "design" },
  { name: "UI/UX Principles", category: "design" },
];

export const skillCategories = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "tools", label: "Tools" },
  { key: "design", label: "Design" },
] as const;
