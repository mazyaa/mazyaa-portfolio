import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "1",
    slug: "portfolio",
    title: "Portfolio Website",
    description: "Modern portfolio built with Next.js and Tailwind CSS",
    longDescription:
      "A modern, responsive portfolio website built with Next.js 16, Tailwind CSS v4, and TypeScript. Features include dark/light theme, animated components from React Bits, and a mobile-first design approach.",
    tags: ["Next.js", "React", "Tailwind", "TypeScript"],
    image: "from-blue-500 via-sky-400 to-amber-400",
    demoUrl: "https://mazyaa.dev",
    repoUrl: "https://github.com/mzryya/portfolio",
    featured: true,
    highlights: ["Dark/light theme", "GSAP animations", "React Bits integration"],
  },
  {
    id: "2",
    slug: "ecommerce",
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce platform with payment integration",
    longDescription:
      "A full-stack e-commerce platform built with Next.js, featuring product management, shopping cart, user authentication, and Stripe payment integration.",
    tags: ["Next.js", "Prisma", "Stripe", "PostgreSQL"],
    image: "from-violet-500 via-purple-400 to-pink-400",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/mzryya/ecommerce",
    featured: true,
    highlights: ["Stripe payments", "Auth system", "Admin dashboard"],
  },
  {
    id: "3",
    slug: "task-manager",
    title: "Task Manager",
    description: "Collaborative task management app with real-time updates",
    tags: ["React", "Socket.io", "Node.js", "MongoDB"],
    image: "from-emerald-500 via-teal-400 to-cyan-400",
    featured: false,
  },
];
