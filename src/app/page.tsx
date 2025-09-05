
"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { LandingSection } from "@/components/sections/landing";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { ExperienceSection } from "@/components/sections/experience";
import { ProjectsSection } from "@/components/sections/projects";
import { CertificationsSection } from "@/components/sections/certifications";
import { BlogSection } from "@/components/sections/blog";
import { ContactSection } from "@/components/sections/contact";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
// import { SplashScreen } from "@/components/splash-screen";

export default function Home() {
  useScrollReveal(".scroll-reveal");
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   // Check if the splash screen has been seen in this session
  //   const splashSeen = sessionStorage.getItem("splashSeen");
  //   if (splashSeen) {
  //     setLoading(false);
  //   }
  // }, []);

  // const handleAnimationComplete = () => {
  //   // Mark splash as seen for the current session and remove it
  //   sessionStorage.setItem("splashSeen", "true");
  //   setLoading(false);
  // };
  
  // if (loading && !sessionStorage.getItem("splashSeen")) {
  //   return <SplashScreen onAnimationComplete={handleAnimationComplete} />;
  // }

  return (
    <>
      <Header />
      <main className="flex flex-col items-center justify-center overflow-x-hidden animate-fade-in-content">
        <LandingSection />
        <AboutSection className="scroll-reveal" />
        <SkillsSection className="scroll-reveal" />
        <ExperienceSection className="scroll-reveal" />
        <ProjectsSection className="scroll-reveal" />
        <CertificationsSection className="scroll-reveal" />
        <BlogSection className="scroll-reveal" />
        <ContactSection />
      </main>
    </>
  );
}
