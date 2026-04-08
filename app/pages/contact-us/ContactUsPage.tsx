import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";

import { ContactFormSection } from "./sections/ContactFormSection";
import { ContactGetInTouchSection } from "./sections/ContactGetInTouchSection";

export function ContactUsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <PageHero title="Contact Us" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
        <ContactGetInTouchSection />
        <ContactFormSection />
      </main>
    </div>
  );
}
