import { SiteHeader } from "@/components/layout/site-header";

import { AutoCarouselSection } from "./sections/AutoCarouselSection";
import { HeroSection } from "./sections/HeroSection";
import { ScrollablePropertiesSection } from "./sections/ScrollablePropertiesSection";

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <HeroSection />
        <ScrollablePropertiesSection />
        <AutoCarouselSection />
      </main>
    </div>
  );
}
