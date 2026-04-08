import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function HeroSection() {
  return (
    <section className="bg-paradise-surface pb-12 pt-10 sm:pb-14 lg:pb-16 lg:pt-14">
      <Container className="flex flex-col items-center text-center">
        <div className="max-w-[900px]">
          <h1 className="font-display text-balance text-[44px] leading-[1.15] tracking-[-0.02em] text-paradise-dark sm:text-[56px] lg:text-[72px] lg:leading-[1.25]">
            Find Your Perfect Home
            <br />
            Across The World
          </h1>
          <p className="mx-auto mt-3 max-w-[620px] text-base leading-[1.5] tracking-[-0.02em] text-paradise-dark/80">
            It is a long established fact that a reader will be distracted by the readable content of a page when
            looking at its layout.
          </p>
          <Button className="mt-8 px-10">
            Get Started <span className="ml-2">→</span>
          </Button>
        </div>
      </Container>

      <div className="relative mt-8 h-[440px] w-full sm:h-[560px] lg:mt-10 lg:h-[618px]">
        <Image
          src="/images/hero-interior.jpg"
          alt="Cozy luxury living room interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
