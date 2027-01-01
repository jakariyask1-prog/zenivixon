import React from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";

// Below-the-fold sections load asynchronously
const WhatWeDoSection = dynamic(
  () => import("@/components/sections/WhatWeDoSection").then((m) => m.WhatWeDoSection)
);
const ProjectShowcaseSection = dynamic(
  () => import("@/components/sections/ProjectShowcaseSection").then((m) => m.ProjectShowcaseSection)
);
const VideoShowcaseSection = dynamic(
  () => import("@/components/sections/VideoShowcaseSection").then((m) => m.VideoShowcaseSection)
);
const HowWeWorkSection = dynamic(
  () => import("@/components/sections/HowWeWorkSection").then((m) => m.HowWeWorkSection)
);
const PilotSprintSection = dynamic(
  () => import("@/components/sections/PilotSprintSection").then((m) => m.PilotSprintSection)
);
const WhyZenivixonSection = dynamic(
  () => import("@/components/sections/WhyZenivixonSection").then((m) => m.WhyZenivixonSection)
);
const FinalCtaSection = dynamic(
  () => import("@/components/sections/FinalCtaSection").then((m) => m.FinalCtaSection)
);

export default function HomePage() {
  return (
    <>
      {/* 01. Hero */}
      <HeroSection />

      {/* 02. What We Do */}
      <div className="section-lazy">
        <WhatWeDoSection />
      </div>

      {/* 03. Production Projects */}
      <div className="section-lazy">
        <ProjectShowcaseSection />
      </div>

      {/* 04. Live System Demonstrations */}
      <div className="section-lazy">
        <VideoShowcaseSection />
      </div>

      {/* 05. How We Work */}
      <div className="section-lazy">
        <HowWeWorkSection />
      </div>

      {/* 06. 7-Day Pilot Sprint & Why ZENIVIXON */}
      <div className="section-lazy">
        <PilotSprintSection />
        <WhyZenivixonSection />
      </div>

      {/* 07. Final CTA & Direct Intake */}
      <div className="section-lazy">
        <FinalCtaSection />
      </div>
    </>
  );
}
