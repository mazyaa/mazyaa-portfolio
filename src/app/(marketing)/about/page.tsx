import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";

export default function AboutPage() {
  return (
    <>
      <AboutSection rayOrigin="top-left" className="pt-24 bg-linear-to-b from-[#f0f4ff] via-[#d9e9ff] to-[#c9dfff] dark:from-[#080b11] dark:via-[#0f172a] dark:to-[#1d3a7e]" />
      <ExperienceSection rayOrigin="bottom-right"  className="bg-linear-to-b from-[#f0f4ff] via-[#d9e9ff] to-[#c9dfff] dark:from-[#080b11] dark:via-[#0f172a] dark:to-[#1d3a7e]"/>
    </>
  );
}
