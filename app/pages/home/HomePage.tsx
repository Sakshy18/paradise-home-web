import { SiteHeader } from "@/components/layout/site-header";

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
        <HeroSection />
        <ScrollablePropertiesSection />
        <AutoCarouselSection />
        <AboutUsSection />
        <ComfortPrioritySection />
        <TourHouseSection />
        <OurAgentsSection />
        <WhatClientsSaySection />
      </main>
    </div>
  );
}
