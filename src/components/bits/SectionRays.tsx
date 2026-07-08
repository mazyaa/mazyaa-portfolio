"use client";

import { useTheme } from "@/hooks/useTheme";
import SideRays from "@/components/bits/background/side-rays";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

interface SectionRaysProps {
  origin: Origin;
}

export function SectionRays({ origin }: SectionRaysProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <SideRays
        speed={2.5}
        rayColor1={isDark ? "#EAB308" : "#d97706"}
        rayColor2={isDark ? "#96c8ff" : "#2563eb"}
        intensity={isDark ? 2.5 : 2}
        spread={2}
        origin={origin}
        tilt={0}
        saturation={isDark ? 1.5 : 1}
        blend={0.75}
        falloff={1.6}
        opacity={1}
      />
    </div>
  );
}
