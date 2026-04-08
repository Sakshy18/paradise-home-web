import { SiteHeader } from "@/components/layout/site-header";
import { MotionReveal } from "@/components/ui/motion-reveal";

import { AboutUsSection } from "./sections/AboutUsSection";
import { AutoCarouselSection } from "./sections/AutoCarouselSection";
import { ComfortPrioritySection } from "./sections/ComfortPrioritySection";
import { HeroSection } from "./sections/HeroSection";
import { WhatClientsSaySection } from "./sections/WhatClientsSaySection";
import { ScrollablePropertiesSection } from "./sections/ScrollablePropertiesSection";
import { TourHouseSection } from "./sections/TourHouseSection";
import { OurAgentsSection } from "./sections/OurAgentsSection";

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <MotionReveal direction="up" delay={0.07}>
          <HeroSection />
        </MotionReveal>
        <MotionReveal direction="left" delay={0.08}>
          <ScrollablePropertiesSection />
        </MotionReveal>
        <MotionReveal direction="right" delay={0.1}>
          <AutoCarouselSection />
        </MotionReveal>
        <MotionReveal direction="up" delay={0.1}>
          <AboutUsSection />
        </MotionReveal>
        <ComfortPrioritySection />
        <MotionReveal direction="right" delay={0.1}>
          <TourHouseSection />
        </MotionReveal>
        <MotionReveal direction="left" delay={0.1}>
          <OurAgentsSection />
        </MotionReveal>
        <MotionReveal direction="up" delay={0.07}>
          <WhatClientsSaySection />
        </MotionReveal>
      </main>
    </div>
  );
}
