import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function AboutUsSection() {
  return (
    <section className="bg-paradise-dark py-20 lg:py-40">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-6">
          <h2 className="text-[40px] font-bold leading-[1.26] tracking-[-0.02em] text-white lg:text-[48px]">
            Your Opportunity to
            <br />
            Breathe A New Way
            <br />
            of Living
          </h2>

          <div className="max-w-[620px] lg:justify-self-end">
            <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-white">
              We help families and investors find homes that fit how they live today and where they want to be
              tomorrow, with verified listings and transparent guidance throughout the journey.
            </p>
            <Button
              href="/pages/contact-us"
              variant="outline"
              className="mt-12 !border-white !text-white hover:!border-white hover:!bg-white hover:!text-paradise-dark"
            >
              Book Home Tour
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
