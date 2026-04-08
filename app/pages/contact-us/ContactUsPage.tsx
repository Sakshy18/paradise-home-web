import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionReveal } from "@/components/ui/motion-reveal";

import { ContactFormSection } from "./sections/ContactFormSection";
import { ContactGetInTouchSection } from "./sections/ContactGetInTouchSection";

export function ContactUsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <MotionReveal direction="up">
          <PageHero title="Contact Us" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
        </MotionReveal>
        <MotionReveal direction="left" delay={0.06}>
          <ContactGetInTouchSection />
        </MotionReveal>
        <MotionReveal direction="right" delay={0.08}>
          <ContactFormSection />
        </MotionReveal>
      </main>
    </div>
  );
}
