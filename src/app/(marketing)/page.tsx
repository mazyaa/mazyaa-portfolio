"use client";

import HeroSection from "@/components/sections/hero/HeroSection";
import { FeaturedProjectsSection } from "@/components/sections/projects/FeaturedProjects";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection rayOrigin="bottom-left" />
    </>
  );
}
