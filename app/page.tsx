import React from "react";
import { FloatingNav } from "@/components/aceternity/FloatingNav";
import { ScrollMotifs } from "@/components/animations/ScrollMotifs";
import { PageLoader } from "@/components/animations/PageLoader";
import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { FeaturedProjectsShowcase } from "@/components/projects/FeaturedProjectsShowcase";
import { ArchitectureApproachSection } from "@/components/sections/ArchitectureApproachSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { GithubActivitySection } from "@/components/sections/GithubActivitySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <PageLoader>
      <div className="relative min-h-screen flex flex-col bg-background text-foreground">
        <ScrollMotifs />
        <FloatingNav />
        <main id="main-content" className="relative z-10 flex-1">
          <Hero />
          <AboutSection />
          <FeaturedProjectsShowcase />
          <ArchitectureApproachSection />
          <CapabilitiesSection />
          <JourneySection />
          <GithubActivitySection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </PageLoader>
  );
}
