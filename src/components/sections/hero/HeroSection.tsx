"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import SideRays from "@/components/bits/background/side-rays";
import BlurText from "@/components/bits/BlurText";
import ElectricBorder from "@/components/bits/ElectricBorder";
import ProfileCard from "@/components/bits/ProfileCard";
import { useTheme } from "@/hooks/useTheme";
import { heroData } from "@/data/hero";

const HeroSection = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="relative isolate min-h-svh w-full overflow-hidden bg-linear-to-b from-[#f0f4ff] via-[#d9e9ff] to-[#c9dfff] dark:from-[#080b11] dark:via-[#0f172a] dark:to-[#1d3a7e]">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <SideRays
          speed={2.5}
          rayColor1={isDark ? "#EAB308" : "#d97706"}
          rayColor2={isDark ? "#96c8ff" : "#2563eb"}
          intensity={isDark ? 2.5 : 2}
          spread={2}
          origin="top-right"
          tilt={0}
          saturation={isDark ? 1.5 : 1}
          blend={0.75}
          falloff={1.6}
          opacity={1}
        />
      </div>

      {/* Radial gradient overlay */}
      <div className="pointer-events-none absolute inset-0 z-1 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_0%,rgba(240,248,255,0.72)_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_0%,rgba(8,11,17,0.82)_100%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-7xl flex-col items-center justify-between gap-12 px-5 pb-12 pt-28 sm:px-8 sm:pb-14 sm:pt-32 md:gap-14 lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)] lg:items-center lg:gap-12 lg:px-12 lg:pb-16 lg:pt-28 xl:px-16">
        {/* Text Content */}
        <div className="flex max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            className="shrink-0 origin-center"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            <h1 className="max-w-[12ch] text-balance bg-linear-to-r from-blue-500 via-sky-400 to-amber-400 bg-clip-text text-4xl font-extrabold leading-[0.95] tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              {heroData.title}
            </h1>
          </motion.div>

          <BlurText
            text={heroData.subtitle}
            delay={150}
            animateBy="words"
            direction="top"
            className="mt-4 text-pretty text-lg font-semibold tracking-wide text-foreground/90 dark:text-white/90 sm:text-xl md:text-2xl lg:text-3xl"
          />

          <BlurText
            text={heroData.description}
            delay={180}
            animateBy="words"
            direction="top"
            className="mt-5 max-w-xl text-pretty text-sm leading-7 text-foreground/70 dark:text-white/70 sm:text-base md:text-lg lg:mt-6 lg:max-w-xl"
          />

          {/* CTA Button */}
          <motion.div
            className="mt-8 sm:mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <ElectricBorder
              color="#EAB308"
              speed={1}
              chaos={0.12}
              borderRadius={9999}
            >
              <Link
                href={heroData.callToAction.url}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-yellow-400 via-amber-400 to-yellow-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_12px_30px_rgba(234,179,8,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(234,179,8,0.32)] sm:px-8 sm:py-4 sm:text-base"
              >
                <span className="relative z-10">{heroData.callToAction.label}</span>
                <ArrowRight
                  size={18}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                />
                <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Link>
            </ElectricBorder>
          </motion.div>
        </div>

        {/* ProfileCard */}
        <motion.div
          className="shrink-0 origin-center self-center justify-self-center lg:self-end lg:justify-self-end"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <ProfileCard
            name="M. Azi Sudarya"
            title="Fullstack Developer"
            handle="mzryya"
            status="available"
            contactText="Contact Me"
            avatarUrl="/images/profile-picturee.png"
            showUserInfo
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => {
              window.location.href = "mailto:azisdryaa9128@gmail.com";
            }}
            behindGlowColor="rgba(125, 190, 255, 0.67)"
            iconUrl="/images/code.png"
            behindGlowEnabled
            innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
          />
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-5 h-28 bg-linear-to-t from-background via-background/70 to-transparent sm:h-32 lg:h-40" />
    </div>
  );
};

export default HeroSection;
