import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SuspenseImage } from "@/components/ui/suspense-image";
import { type PropertyDetailSpec } from "@/lib/data/property-details";

import { PropertyDetailsTabsSection } from "./sections/PropertyDetailsTabsSection";
import { PropertyHeroCarousel } from "./sections/PropertyHeroCarousel";

type PropertyDetailsPageProps = {
  property: PropertyDetailSpec;
};

export function PropertyDetailsPage({ property }: PropertyDetailsPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />

      <main>
        <Container className="py-10">
          <MotionReveal delay={0.05}>
            <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-paradise-dark">
              <li>
                <Link href="/" className="transition-opacity duration-200 hover:opacity-70">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="mx-1 inline-flex size-5 items-center justify-center">
                <Image
                  src="/images/svg/property-details-breadcrumb-arrow.svg"
                  alt=""
                  aria-hidden="true"
                  width={9}
                  height={4}
                  className="-rotate-90"
                />
              </li>
              <li>
                <Link href="/pages/properties" className="transition-opacity duration-200 hover:opacity-70">
                  Properties
                </Link>
              </li>
              <li aria-hidden="true" className="mx-1 inline-flex size-5 items-center justify-center">
                <Image
                  src="/images/svg/property-details-breadcrumb-arrow.svg"
                  alt=""
                  aria-hidden="true"
                  width={9}
                  height={4}
                  className="-rotate-90"
                />
              </li>
              <li aria-current="page" className="truncate">
                {property.title}
              </li>
            </ol>
            </nav>
          </MotionReveal>

          <section className="mb-12 space-y-8">
            <MotionReveal delay={0.1}>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h1 className="text-[36px] font-bold leading-[1.26] tracking-[-0.02em] text-paradise-dark lg:text-[48px]">{property.title}</h1>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[18px] font-light leading-[1.55] tracking-[-0.02em] text-paradise-dark">
                  <Image
                    src="/images/svg/property-details-location.svg"
                    alt=""
                    aria-hidden="true"
                    width={16}
                    height={21}
                    className="h-6 w-auto"
                  />
                  <p>{property.address}</p>
                </div>
                <p className="mt-2 text-[18px] font-medium leading-[1.55] tracking-[-0.02em] text-paradise-dark">{property.price}</p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label="Add to favorites"
                  className="inline-flex h-12 w-12 items-center justify-center border border-paradise-dark bg-white"
                >
                  <Image src="/images/svg/property-details-heart.svg" alt="" aria-hidden="true" width={24} height={24} className="size-6" />
                </button>
                <button
                  type="button"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-paradise-dark px-6 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-white"
                >
                  <Image src="/images/svg/property-details-share.svg" alt="" aria-hidden="true" width={24} height={24} className="size-6" />
                  Share
                </button>
              </div>
            </div>
            </MotionReveal>

            <MotionReveal delay={0.05}>
              <PropertyHeroCarousel
                title={property.title}
                heroImage={property.heroImage}
                galleryImages={property.similarProperties.map((item) => item.image)}
              />
            </MotionReveal>
          </section>

          <MotionReveal delay={0.1}>
            <PropertyDetailsTabsSection property={property} />
          </MotionReveal>

          <section className="mt-20">
            <MotionReveal delay={0.05}>
              <h2 className="text-[48px] font-bold leading-[1.26] tracking-[-0.02em] text-paradise-dark">Similar Properties</h2>
            </MotionReveal>

            <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-8">
              {property.similarProperties.map((similarProperty) => (
                <MotionReveal key={similarProperty.id} delay={0.1}>
                  <article className="space-y-4">
                  <div className="relative h-[260px] overflow-hidden bg-[#f7f7f7] lg:h-[400px]">
                    <SuspenseImage
                      src={similarProperty.image}
                      alt={similarProperty.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 604px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">{similarProperty.title}</h3>
                      <p className="mt-1 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">{similarProperty.price}</p>
                    </div>

                    <Link
                      href={`/pages/properties/${similarProperty.id}`}
                      className="inline-flex h-12 items-center justify-center border border-paradise-dark px-8 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark"
                    >
                      View Details
                    </Link>
                  </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </section>
        </Container>
      </main>

      <SiteFooter />
    </div>
  );
}
