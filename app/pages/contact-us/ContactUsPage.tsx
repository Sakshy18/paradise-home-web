import { SiteHeader } from "@/components/layout/site-header";

import { ContactFormSection } from "./sections/ContactFormSection";
import { ContactGetInTouchSection } from "./sections/ContactGetInTouchSection";
import { ContactHeroSection } from "./sections/ContactHeroSection";

export function ContactUsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <ContactHeroSection />
        <ContactGetInTouchSection />
        <ContactFormSection />
      </main>
    </div>
  );
}
