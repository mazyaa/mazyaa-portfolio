import type { ReactNode } from "react";
import { SectionRays } from "@/components/bits/SectionRays";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

interface SectionShellProps {
  id?: string;
  children: ReactNode;
  className?: string;
  rayOrigin?: Origin;
}

export function SectionShell({ id, children, className = "", rayOrigin }: SectionShellProps) {
  const hasRays = !!rayOrigin;

  return (
    <section
      id={id}
      className={`py-16 lg:py-24 ${hasRays ? "relative overflow-hidden" : ""} ${className}`}
    >
      {hasRays && <SectionRays origin={rayOrigin} />}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
