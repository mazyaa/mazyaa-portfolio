import { Container } from "@/components/common/Container";
import { SectionShell } from "@/components/common/SectionShell";
import { projects } from "@/data/projects";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <SectionShell className="pt-32 bg-linear-to-b from-[#f0f4ff] via-[#d9e9ff] to-[#c9dfff] dark:from-[#080b11] dark:via-[#0f172a] dark:to-[#1d3a7e]">
      <Container>
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>

        <div className="max-w-3xl">
          {/* Image area */}
          {project.image?.startsWith("/images/") ? (
            <div className="relative mb-8 h-56 overflow-hidden rounded-xl sm:h-72">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          ) : (
            <div
              className={`mb-8 flex h-56 items-center justify-center rounded-xl bg-linear-to-br sm:h-72 ${
                project.image || "from-muted to-muted/50"
              }`}
            >
              <span className="text-6xl font-black tracking-tight text-white/20 select-none">
                {project.title.charAt(0)}
              </span>
            </div>
          )}

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-3 text-lg text-muted-foreground">{project.description}</p>

          {/* Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-6 flex items-center gap-4">
            {project.demoUrl && (
              <Link
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-amber-500 transition-colors"
              >
                Live Demo <ArrowUpRight size={16} />
              </Link>
            )}
            {project.repoUrl && (
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <GitHubIcon size={16} /> View Source
              </Link>
            )}
          </div>

          {/* Long description */}
          {project.longDescription && (
            <p className="mt-8 text-base leading-7 text-foreground/80 sm:text-lg sm:leading-8">
              {project.longDescription}
            </p>
          )}

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Highlights
              </h3>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                    <span className="size-1.5 rounded-full bg-amber-500" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </SectionShell>
  );
}
