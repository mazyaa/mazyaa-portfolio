"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import SideRays from "@/components/bits/background/side-rays";
import BlurText from "@/components/bits/BlurText";
import ElectricBorder from "@/components/bits/ElectricBorder";
import ProfileCard from "@/components/bits/ProfileCard";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useTheme } from "@/hooks/useTheme";
import { heroData } from "@/data/hero";

const HeroSection = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-linear-to-b from-[#f0f4ff] to-[#c9dfff] dark:from-[#080b11] dark:to-[#1d3a7e]">
      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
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
      <div className="absolute inset-0 z-1 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_0%,rgba(240,248,255,0.8)_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_0%,rgba(8,11,17,0.8)_100%)]" />

      {/* Navbar */}
      <Navbar />

      {/* Floating Theme Toggle */}
      <div className="fixed top-4 right-4 z-1001">
        <ThemeToggle />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col lg:flex-row items-center justify-center lg:justify-between gap-8 lg:gap-0 px-4 sm:px-8 lg:px-20 pb-10 lg:pb-20 pt-20 lg:pt-0">
        {/* Text Content */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left max-w-xl">
          <motion.div
            className="shrink-0 scale-[0.6] sm:scale-[0.7] md:scale-[0.85] lg:scale-100 origin-center"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            <BlurText
              text={heroData.title}
              delay={150}
              animateBy="words"
              direction="top"
              className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-bold bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight"
            />
          </motion.div>

          <BlurText
            text={heroData.subtitle}
            delay={150}
            animateBy="words"
            direction="top"
            className="mt-2 text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-foreground/90 dark:text-white/90"
          />

          <BlurText
            text={heroData.description}
            delay={180}
            animateBy="words"
            direction="top"
            className="mt-4 text-sm sm:text-base md:text-lg text-foreground/70 dark:text-white/70 max-w-md lg:max-w-lg leading-relaxed"
          />

          {/* CTA Button */}
          <motion.div
            className="mt-8"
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
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-yellow-500 to-yellow-600 px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-black shadow-lg transition-all duration-300 hover:shadow-yellow-500/30 hover:scale-105"
              >
                <span className="relative z-10">
                  {heroData.callToAction.label}
                </span>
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
          className="shrink-0 scale-[0.6] sm:scale-[0.7] md:scale-[0.85] lg:scale-100 origin-center"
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
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-background to-transparent z-5 pointer-events-none" />
    </div>
  );
};

export default HeroSection;
