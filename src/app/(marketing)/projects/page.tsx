import { Container } from "@/components/common/Container";
import { SectionShell } from "@/components/common/SectionShell";
import { ProjectCard } from "@/components/sections/projects/ProjectCard";
import { projects } from "@/data/projects";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProjectsPage() {
  return (
    <SectionShell className="pt-32" rayOrigin="top-right">
      <Container>
        <div className="mb-12">
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-amber-500 dark:text-amber-400">
            Work
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">All Projects</h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
            A complete list of projects I&apos;ve built.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group"
            >
              <ProjectCard project={project} />
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
          >
            <ArrowRight size={16} /> Back to Home
          </Link>
        </div>
      </Container>
    </SectionShell>
  );
}
