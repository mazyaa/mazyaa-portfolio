import { Container } from "@/components/common/Container";
import { SectionShell } from "@/components/common/SectionShell";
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
              className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-lg"
            >
              <h2 className="text-lg font-bold group-hover:text-amber-500 transition-colors">
                {project.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-foreground group-hover:text-amber-500 transition-colors">
                View Details <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
