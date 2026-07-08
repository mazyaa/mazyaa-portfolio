"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import PillNav from "@/components/bits/PillNav";
import { siteConfig } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-1000 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <PillNav
        items={siteConfig.navItems}
        activeHref={pathname}
        className="mx-auto"
        baseColor="var(--pillnav-base)"
        pillColor="var(--pillnav-pill-bg)"
        hoveredPillTextColor="var(--pillnav-hover-text)"
        pillTextColor="var(--pillnav-pill-text)"
        initialLoadAnimation={true}
      />
    </div>
  );
}
