import type { ReactNode } from "react";
import { SectionRays } from "@/components/bits/SectionRays";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

interface SectionShellProps {
  id?: string;
  children: ReactNode;
  className?: string;
  rayOrigin?: Origin;
}

export function SectionShell({
  id,
  children,
  className = "",
  rayOrigin,
}: SectionShellProps) {
  const hasRays = !!rayOrigin;

  return (
    <section
      id={id}
      className={`py-16 lg:py-34 ${hasRays ? "relative overflow-hidden" : ""} ${className}`}
    >
      {hasRays && <SectionRays origin={rayOrigin} />}
      {hasRays &&
      <>
        <div className="pointer-events-none absolute inset-x-0 top-0 z-1 h-16 bg-linear-to-b from-background to-transparent sm:h-20 lg:h-24" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-1 h-16 bg-linear-to-t from-background to-transparent sm:h-20 lg:h-24" />
      </>
      }
      <div className="relative z-10">{children}</div>
    </section>
  );
}
