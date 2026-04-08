import { ComfortPrioritySection } from "@/app/pages/home/sections/ComfortPrioritySection";
import { OurAgentsSection } from "@/app/pages/home/sections/OurAgentsSection";
import { WhatClientsSaySection } from "@/app/pages/home/sections/WhatClientsSaySection";

import { AboutImageSection } from "./sections/AboutImageSection";
import { AboutOpportunitySection } from "./sections/AboutOpportunitySection";
import { AboutTopSection } from "./sections/AboutTopSection";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <AboutTopSection />
        <AboutOpportunitySection />
        <AboutImageSection />
        <ComfortPrioritySection />
        <OurAgentsSection />
        <WhatClientsSaySection />
      </main>
    </div>
  );
}
