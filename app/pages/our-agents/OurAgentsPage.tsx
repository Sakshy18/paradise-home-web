import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";

import { AgentsGridSection } from "./sections/AgentsGridSection";

export function OurAgentsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <PageHero title="Our Agents" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Agents" }]} />
        <AgentsGridSection />
      </main>
    </div>
  );
}
