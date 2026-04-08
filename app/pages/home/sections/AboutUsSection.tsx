import { Container } from "@/components/ui/container";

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
              It is a long established fact that a reader will be distracted by the readable content of a page when
              looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution
              of letters, as opposed to using.
            </p>
            <button
              type="button"
              className="mt-12 border border-white px-8 py-4 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-white"
            >
              Book Home Tour
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
