import { SiteHeader } from "@/components/layout/site-header";

import { PropertiesListingSection } from "./sections/PropertiesListingSection";

export function PropertiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <PropertiesListingSection />
      </main>
    </div>
  );
}
