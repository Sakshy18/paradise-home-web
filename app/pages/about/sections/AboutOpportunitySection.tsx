import { Button } from "@/components/ui/button";

export function AboutOpportunitySection() {
  return (
    <section className="bg-white px-4 pb-20 pt-10 sm:px-6 lg:px-[100px] lg:pt-10">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-6">
        <h2 className="text-[40px] font-bold leading-[1.26] tracking-[-0.02em] text-paradise-dark lg:text-[48px]">
          Your Opportunity to
          <br />
          Breathe A New Way
          <br />
          of Living
        </h2>

        <div>
          <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
            Paradise was built to make premium real estate simpler to access. Our advisors combine local market
            insight with data-led recommendations so buyers can move confidently.
          </p>
          <Button href="/pages/contact-us" className="mt-12">
            Book Home Tour
          </Button>
        </div>
      </div>
    </section>
  );
}
