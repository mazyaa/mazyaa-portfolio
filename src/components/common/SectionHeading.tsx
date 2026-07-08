"use client";

import SplitText from "@/components/bits/SplitText";

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ title, eyebrow, description, className = "" }: SectionHeadingProps) {
  return (
    <div className={`mb-12 sm:mb-16 ${className}`}>
      {eyebrow && (
        <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-amber-500 dark:text-amber-400">
          {eyebrow}
        </span>
      )}
      <SplitText
        text={title}
        tag="h2"
        splitType="chars"
        delay={40}
        duration={0.9}
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl"
        textAlign="inherit"
      />
      {description && (
        <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
