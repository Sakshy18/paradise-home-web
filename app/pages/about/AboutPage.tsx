import { ComfortPrioritySection } from "@/app/pages/home/sections/ComfortPrioritySection";
import { OurAgentsSection } from "@/app/pages/home/sections/OurAgentsSection";
import { WhatClientsSaySection } from "@/app/pages/home/sections/WhatClientsSaySection";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionReveal } from "@/components/ui/motion-reveal";

import { AboutImageSection } from "./sections/AboutImageSection";
import { AboutOpportunitySection } from "./sections/AboutOpportunitySection";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <MotionReveal direction="up">
          <PageHero title="About Us" breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
        </MotionReveal>
        <MotionReveal direction="left" delay={0.05}>
          <AboutOpportunitySection />
        </MotionReveal>
        <MotionReveal direction="right" delay={0.06}>
          <AboutImageSection />
        </MotionReveal>
        <ComfortPrioritySection />
        <MotionReveal direction="left" delay={0.06}>
          <OurAgentsSection />
        </MotionReveal>
        <MotionReveal direction="up" delay={0.06}>
          <WhatClientsSaySection />
        </MotionReveal>
      </main>
    </div>
  );
}
