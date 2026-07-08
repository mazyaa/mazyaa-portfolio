"use client";

import { SectionShell } from "@/components/common/SectionShell";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { skills, skillCategories } from "@/data/skills";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export function SkillsSection({ rayOrigin, className }: { rayOrigin?: Origin; className?: string }) {
  return (
    <SectionShell id="skills" className={`bg-muted/30 ${className ?? ""}`.trim()} rayOrigin={rayOrigin}>
      <Container>
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills & Tools"
          description="Technologies I work with on a daily basis."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat) => {
            const categorySkills = skills.filter((s) => s.category === cat.key);

            return (
              <div
                key={cat.key}
                className="rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-6"
              >
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-amber-500">
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </SectionShell>
  );
}
