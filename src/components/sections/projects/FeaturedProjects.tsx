"use client";

import { SectionShell } from "@/components/common/SectionShell";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCard } from "@/components/sections/projects/ProjectCard";
import { projects } from "@/data/projects";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export function FeaturedProjectsSection({ rayOrigin, className }: { rayOrigin?: Origin; className?: string }) {
  const featured = projects.filter((p) => p.featured);

  return (
    <SectionShell id="projects" className={`bg-muted/30 ${className ?? ""}`.trim()} rayOrigin={rayOrigin}>
      <Container>
        <SectionHeading
          eyebrow="Work"
          title="Featured Projects"
          description="A selection of recent work I'm proud of."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
          >
            View All Projects <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </SectionShell>
  );
}
