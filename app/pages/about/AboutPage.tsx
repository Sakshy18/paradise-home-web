import { ComfortPrioritySection } from "@/app/pages/home/sections/ComfortPrioritySection";
import { OurAgentsSection } from "@/app/pages/home/sections/OurAgentsSection";
import { WhatClientsSaySection } from "@/app/pages/home/sections/WhatClientsSaySection";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";

import { AboutImageSection } from "./sections/AboutImageSection";
import { AboutOpportunitySection } from "./sections/AboutOpportunitySection";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <PageHero title="About Us" breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
        <AboutOpportunitySection />
        <AboutImageSection />
        <ComfortPrioritySection />
        <OurAgentsSection />
        <WhatClientsSaySection />
      </main>
    </div>
  );
}
