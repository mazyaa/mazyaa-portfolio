import type { Skill } from "@/types/skill";

export const skills: Skill[] = [
  // Languages
  { name: "HTML5", category: "languages" },
  { name: "CSS3", category: "languages" },
  { name: "JavaScript (ES6+)", category: "languages" },
  { name: "TypeScript", category: "languages" },
  { name: "PHP", category: "languages" },

  // Frontend
  { name: "React.js", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Bootstrap", category: "frontend" },
  { name: "Material UI", category: "frontend" },
  { name: "DaisyUI", category: "frontend" },
  { name: "HeroUI", category: "frontend" },

  // Backend
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "Laravel", category: "backend" },
  { name: "CodeIgniter", category: "backend" },
  { name: "REST API", category: "backend" },
  { name: "JWT Authentication", category: "backend" },
  { name: "Swagger / OpenAPI", category: "backend" },
  { name: "Nodemailer", category: "backend" },

  // Database
  { name: "PostgreSQL", category: "database" },
  { name: "MySQL", category: "database" },
  { name: "MongoDB", category: "database" },
  { name: "Supabase", category: "database" },
  { name: "Prisma ORM", category: "database" },

  // Cloud & Deployment
  { name: "Vercel", category: "cloud" },
  { name: "AWS", category: "cloud" },
  { name: "Google Cloud", category: "cloud" },
  { name: "ImageKit", category: "cloud" },

  // Tools
  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
  { name: "VS Code", category: "tools" },
  { name: "Postman", category: "tools" },
  { name: "Figma", category: "tools" },
  { name: "Laragon", category: "tools" },
  { name: "XAMPP", category: "tools" },

  // Testing
  { name: "Jest", category: "testing" },

  // AI Tools
  { name: "ChatGPT", category: "ai" },
  { name: "GitHub Copilot", category: "ai" },
  { name: "Claude", category: "ai" },
  { name: "Gemini", category: "ai" },
  { name: "Cursor AI", category: "ai" },
];

export const skillCategories = [
  { key: "languages", label: "Languages" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "database", label: "Database" },
  { key: "cloud", label: "Cloud & Deployment" },
  { key: "tools", label: "Tools" },
  { key: "testing", label: "Testing" },
  { key: "ai", label: "AI Tools" },
] as const;
