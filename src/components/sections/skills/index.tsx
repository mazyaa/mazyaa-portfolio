"use client";

import { SectionShell } from "@/components/common/SectionShell";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Stack } from "@/components/bits/Stack";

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

        <Stack />
      </Container>
    </SectionShell>
  );
}
