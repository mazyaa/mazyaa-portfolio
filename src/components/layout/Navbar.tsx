"use client";

import PillNav from "@/components/bits/PillNav";
import { siteConfig } from "@/lib/constants";

export function Navbar() {
  return (
    <PillNav
      items={siteConfig.navItems}
      className="mx-auto"
      baseColor="var(--pillnav-base)"
      pillColor="var(--pillnav-pill-bg)"
      hoveredPillTextColor="var(--pillnav-hover-text)"
      pillTextColor="var(--pillnav-pill-text)"
      initialLoadAnimation={true}
    />
  );
}
