"use client";

import { Container } from "@/components/common/Container";
import { SectionShell } from "@/components/common/SectionShell";
import Link from "next/link";

const MOCK_PROJECTS = [
  {
    slug: "portfolio",
    title: "Portfolio Website",
    description: "Modern portfolio built with Next.js and Tailwind CSS",
    tags: ["Next.js", "React", "Tailwind"],
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce platform with payment integration",
    tags: ["Next.js", "Prisma", "Stripe"],
  },
];

export default function ProjectsPage() {
  return (
    <SectionShell className="pt-32">
      <Container>
        <h1 className="text-4xl font-bold mb-8">Projects</h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_PROJECTS.map(project => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group rounded-xl border border-border p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
            >
              <h2 className="text-xl font-semibold group-hover:text-primary transition-colors">
                {project.title}
              </h2>
              <p className="mt-2 text-muted-foreground">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="rounded-full bg-muted px-3 py-1 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
