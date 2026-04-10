import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SuspenseImage } from "@/components/ui/suspense-image";
import { PropertySearchBar } from "./SearchSection";

export function HeroSection() {
  return (
    <section className="bg-white pb-8 pt-10 sm:pb-10 lg:pb-12 lg:pt-14">
      <Container className="flex flex-col items-center text-center">
        <div className="max-w-[900px]">
          <h1 className="font-display text-balance text-[44px] font-bold leading-[1.15] tracking-[-0.03em] text-paradise-dark sm:text-[56px] lg:text-[72px] lg:leading-[1.26]">
            Find Your Perfect Home
            <br />
            Across The World
          </h1>
          <p className="mx-auto mt-3 max-w-[620px] text-base leading-[1.5] tracking-[-0.02em] text-paradise-dark/80">
            Discover homes that match your lifestyle, budget, and timeline with local experts guiding every step from
            shortlisting to closing.
          </p>
          <Button href="/pages/properties" className="mt-8 px-10">
            Get Started <span className="ml-2">→</span>
          </Button>
        </div>
      </Container>

      <div className="relative mt-8 h-[440px] w-full sm:h-[560px] lg:mt-10 lg:h-[618px]">
        <SuspenseImage
          src="/images/png/hero-interior.jpg"
          alt="Cozy luxury living room interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 top-0 z-10">
          <Container>
            <PropertySearchBar />
          </Container>
        </div>
      </div>
    </section>
  );
}
