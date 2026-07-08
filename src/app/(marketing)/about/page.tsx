import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { SkillsSection } from "@/components/sections/skills";

export default function AboutPage() {
  return (
    <>
      <AboutSection rayOrigin="top-left" className="pt-24" />
      <ExperienceSection rayOrigin="bottom-right" />
      <SkillsSection rayOrigin="top-left" />
    </>
  );
}
