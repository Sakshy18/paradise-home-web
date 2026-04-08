import { SiteHeader } from "@/components/layout/site-header";

import { HeroSection } from "./sections/HeroSection";
import { SearchSection } from "./sections/SearchSection";

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <HeroSection />
        <SearchSection />
      </main>
    </div>
  );
}
