import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionReveal } from "@/components/ui/motion-reveal";

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <MotionReveal direction="up">
          <PageHero title="Privacy Policy" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        </MotionReveal>

        <MotionReveal direction="left" delay={0.03}>
          <section className="bg-white px-4 pb-20 sm:px-6 lg:px-[100px]">
          <div className="mx-auto w-full max-w-[1240px] space-y-10">
            <article className="space-y-1">
              <h2 className="text-[30px] font-bold leading-[1.2] text-paradise-dark">Information We Collect</h2>
              <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
                We collect personal details you provide directly, such as your name, email address, phone number,
                property preferences, and any information submitted through inquiry or booking forms. We also collect
                technical data like browser type, device information, and page interactions to improve site performance
                and user experience.
              </p>
            </article>

            <article className="space-y-1">
              <h2 className="text-[30px] font-bold leading-[1.2] text-paradise-dark">How We Use Your Data</h2>
              <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
                We use collected data to respond to your inquiries, schedule tours, share relevant listings, and
                provide customer support. Usage data helps us understand which pages and features are most useful so we
                can improve navigation, content quality, and conversion flows. We do not sell your personal data to
                third parties.
              </p>
            </article>

            <article className="space-y-1">
              <h2 className="text-[30px] font-bold leading-[1.2] text-paradise-dark">Data Security and Your Choices</h2>
              <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
                We apply reasonable technical and organizational safeguards to protect your information. You can request
                access, correction, or deletion of your data by contacting us at info@paradise.com. If you no longer
                want marketing communication, you can unsubscribe at any time. We may update this policy when legal or
                operational requirements change.
              </p>
            </article>
          </div>
          </section>
        </MotionReveal>
      </main>
    </div>
  );
}
