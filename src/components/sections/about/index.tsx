"use client";

import { SectionShell } from "@/components/common/SectionShell";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { aboutData } from "@/data/about";
import Image from "next/image";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export function AboutSection({ rayOrigin, className }: { rayOrigin?: Origin; className?: string }) {
  return (
    <SectionShell id="about" className={className} rayOrigin={rayOrigin}>
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Who I Am"
          description="A quick overview of my background and what I do."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-16">
          {/* Bio */}
          <div className="space-y-5">
            {aboutData.bio.map((paragraph, i) => (
              <p key={i} className="text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                {paragraph}
              </p>
            ))}

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 sm:gap-6">
              {aboutData.stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border bg-card p-4 text-center sm:p-5">
                  <span className="block text-2xl font-extrabold tracking-tight text-amber-500 sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs leading-tight text-muted-foreground sm:text-sm">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Info Card */}
          <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex flex-col items-center text-center">
              <div className="relative size-28 overflow-hidden rounded-full border-2 border-border sm:size-32">
                <Image
                  src="/images/profile-picturee.png"
                  alt="M. Azi Sudarya"
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
              <h3 className="mt-4 text-lg font-bold">M. Azi Sudarya</h3>
              <p className="text-sm text-muted-foreground">Fullstack Developer</p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Available for work
              </span>
            </div>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
