"use client";

import { SectionShell } from "@/components/common/SectionShell";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { experiences } from "@/data/experience";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export function ExperienceSection({ rayOrigin, className }: { rayOrigin?: Origin; className?: string }) {
  return (
    <SectionShell id="experience" className={className} rayOrigin={rayOrigin}>
      <Container>
        <SectionHeading
          eyebrow="Career"
          title="Where I've Worked"
          description="My professional journey so far."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-border sm:left-[15px]" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-10 sm:pl-12">
                {/* Dot */}
                <div className="absolute left-[4px] top-1.5 size-[15px] rounded-full border-2 border-amber-500/60 bg-background sm:left-[8px]" />

                {/* Card */}
                <div className="rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="text-base font-bold sm:text-lg">{exp.role}</h3>
                      <span className="text-sm text-amber-500">{exp.company}</span>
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
            ))}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
