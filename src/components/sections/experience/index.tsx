"use client";

import { SectionShell } from "@/components/common/SectionShell";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { experiences } from "@/data/experience";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export function ExperienceSection({ rayOrigin, className }: { rayOrigin?: Origin; className?: string }) {
  const work = experiences.filter((e) => e.type === "work");
  const org = experiences.filter((e) => e.type === "organization");

  return (
    <SectionShell id="experience" className={className} rayOrigin={rayOrigin}>
      <Container>
        <SectionHeading
          eyebrow="Career"
          title="Where I've Worked"
          description="My professional journey so far."
        />

        {/* Work Experience */}
        <div className="relative">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
            Work Experience
          </h3>
          <div className="relative">
            <div className="absolute left-2.75 top-2 h-[calc(100%-1rem)] w-px bg-border sm:left-3.75" />
            <div className="space-y-8">
              {work.map((exp, i) => (
                <ExpCard key={i} exp={exp} dotColor="border-amber-500/60" textColor="text-amber-500" />
              ))}
            </div>
          </div>
        </div>

        {/* Organization */}
        <div className="relative mt-12">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
            Organization
          </h3>
          <div className="relative">
            <div className="absolute left-2.75 top-2 h-[calc(100%-1rem)] w-px bg-border sm:left-3.75" />
            <div className="space-y-8">
              {org.map((exp, i) => (
                <ExpCard key={i} exp={exp} dotColor="border-sky-500/60" textColor="text-sky-500" />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}

function ExpCard({ exp, dotColor, textColor }: { exp: { company: string; role: string; period: string; description: string; technologies: string[]; type: string }; dotColor: string; textColor: string }) {
  return (
    <div className="relative pl-10 sm:pl-12">
      <div className={`absolute left-1 top-1.5 size-3.75 rounded-full border-2 bg-background sm:left-2 ${dotColor}`} />
      <div className="rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <div>
            <h4 className="text-base font-bold sm:text-lg">{exp.role}</h4>
            <span className={`text-sm ${textColor}`}>{exp.company}</span>
          </div>
          <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
            {exp.period}
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
          {exp.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {exp.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
