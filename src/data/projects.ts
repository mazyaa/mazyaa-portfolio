import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "1",
    slug: "portfolio",
    title: "Portfolio Website",
    description: "Modern portfolio built with Next.js and Tailwind CSS",
    tags: ["Next.js", "React", "Tailwind", "TypeScript"],
  },
  {
    id: "2",
    slug: "ecommerce",
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce platform with payment integration",
    tags: ["Next.js", "Prisma", "Stripe", "PostgreSQL"],
  },
];
