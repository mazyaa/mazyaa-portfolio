"use client";

import HeroSection from "@/components/sections/hero/HeroSection";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { SkillsSection } from "@/components/sections/skills";
import { FeaturedProjectsSection } from "@/components/sections/projects/FeaturedProjects";
import { ContactSection } from "@/components/sections/contact";
import { GitHubStatsParent } from "@/components/sections/github";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection
        rayOrigin="top-left"
        className="bg-linear-to-b from-[#f0f4ff] via-[#d9e9ff] to-[#c9dfff] dark:from-[#080b11] dark:via-[#0f172a] dark:to-[#1d3a7e]"
      />
      <ExperienceSection
        rayOrigin="bottom-right"
        className="bg-linear-to-b from-[#f0f4ff] via-[#d9e9ff] to-[#c9dfff] dark:from-[#080b11] dark:via-[#0f172a] dark:to-[#1d3a7e]"
      />
      <SkillsSection
        rayOrigin="top-left"
        className="bg-linear-to-b from-[#f0f4ff] via-[#d9e9ff] to-[#c9dfff] dark:from-[#080b11] dark:via-[#0f172a] dark:to-[#1d3a7e]"
      />
      <GitHubStatsParent
        rayOrigin="bottom-right"
        className="bg-linear-to-b from-[#f0f4ff] via-[#d9e9ff] to-[#c9dfff] dark:from-[#080b11] dark:via-[#0f172a] dark:to-[#1d3a7e]"
      />
      <FeaturedProjectsSection
        rayOrigin="bottom-right"
        className="bg-linear-to-b from-[#f0f4ff] via-[#d9e9ff] to-[#c9dfff] dark:from-[#080b11] dark:via-[#0f172a] dark:to-[#1d3a7e]"
      />
      <ContactSection rayOrigin="top-left" />
    </>
  );
}
