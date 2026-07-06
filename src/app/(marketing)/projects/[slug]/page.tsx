"use client";

import { useParams } from "next/navigation";
import { Container } from "@/components/common/Container";
import { SectionShell } from "@/components/common/SectionShell";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const PROJECTS_MAP: Record<string, { title: string; description: string; details: string }> = {
  portfolio: {
    title: "Portfolio Website",
    description: "Modern portfolio built with Next.js and Tailwind CSS",
    details:
      "A modern, responsive portfolio website built with Next.js 16, Tailwind CSS v4, and TypeScript. Features include dark/light theme, animated components from React Bits, and a mobile-first design approach.",
  },
  ecommerce: {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce platform with payment integration",
    details:
      "A full-stack e-commerce platform built with Next.js, featuring product management, shopping cart, user authentication, and Stripe payment integration.",
  },
};

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const project = PROJECTS_MAP[slug];

  if (!project) {
    return (
      <SectionShell className="pt-32">
        <Container>
          <h1 className="text-4xl font-bold">Project not found</h1>
          <Link href="/projects" className="mt-4 inline-flex items-center gap-2 text-primary hover:underline">
            <ArrowLeft size={16} /> Back to projects
          </Link>
        </Container>
      </SectionShell>
    );
  }

  return (
    <SectionShell className="pt-32">
      <Container>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>
        <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
        <p className="text-lg text-muted-foreground mb-6">{project.description}</p>
        <p className="text-foreground/80 leading-relaxed">{project.details}</p>
      </Container>
    </SectionShell>
  );
}
