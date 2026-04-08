import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionReveal } from "@/components/ui/motion-reveal";

import { AgentsGridSection } from "./sections/AgentsGridSection";

export function OurAgentsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <MotionReveal direction="up">
          <PageHero title="Our Agents" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Agents" }]} />
        </MotionReveal>
        <MotionReveal direction="left" delay={0.04}>
          <AgentsGridSection />
        </MotionReveal>
      </main>
    </div>
  );
}
