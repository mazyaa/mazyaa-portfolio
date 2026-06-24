"use client";

import SideRays from "@/components/bits/background/side-rays";
import BlurText from "@/components/bits/BlurText";
import ProfileCard from "@/components/bits/ProfileCard";

const HeroSection = () => {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-linear-to-b from-[#080b11] to-[#1d3a7e]">
      {/* Background layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <SideRays
          speed={2.5}
          rayColor1="#EAB308"
          rayColor2="#96c8ff"
          intensity={2.5}
          spread={2}
          origin="top-right"
          tilt={0}
          saturation={1.5}
          blend={0.75}
          falloff={1.6}
          opacity={1}
        />
      </div>

      {/* Foreground layer */}
      <div className="relative z-10 flex h-full flex-col lg:flex-row items-center justify-around">
        <BlurText
          text="Hello, I'M Muhamad Azi Sudarya!"
          delay={200}
          animateBy="words"
          direction="top"
          className="text-xl mb-8 font-medium text-white text-center"
        />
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
      </div>
    </div>
  );
};

export default HeroSection;
