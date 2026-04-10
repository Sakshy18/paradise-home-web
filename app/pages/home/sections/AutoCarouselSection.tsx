import { Button } from "@/components/ui/button";
import { SuspenseImage } from "@/components/ui/suspense-image";
import { exploreProperties } from "@/lib/data/home";

const loopedExploreProperties = [...exploreProperties, ...exploreProperties];

export function AutoCarouselSection() {
  return (
    <section className="overflow-hidden bg-white pb-24 pt-12 sm:pt-14 lg:pb-40 lg:pt-20">
      <div className="px-4 sm:px-6 lg:px-[100px]">
        <h2 className="text-[36px] font-bold leading-[1.26] tracking-[-0.02em] text-paradise-dark lg:text-[48px]">
          Explore Properties
        </h2>
      </div>

      <div className="relative mt-8 h-[440px] sm:h-[560px] lg:mt-12 lg:h-[680px]">
        <ul className="explore-carousel-track absolute left-1/2 top-0 flex -translate-x-1/2 gap-[20px] md:gap-7 lg:gap-8 motion-reduce:animate-none">
          {loopedExploreProperties.map((property, index) => (
            <li key={`${property.id}-${index}`} className="group w-[700px] shrink-0 md:w-[860px] lg:w-[1100px]">
              <div className="relative h-[360px] overflow-hidden bg-[#f7f7f7] md:h-[480px] lg:h-[600px]">
                <SuspenseImage
                  src={property.image}
                  alt={property.title}
                  fill
                  sizes="(max-width: 768px) 700px, (max-width: 1280px) 860px, 1100px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="mt-3 flex items-center gap-4 md:mt-4 md:gap-6 lg:mt-4 lg:gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">{property.title}</p>
                  <p className="mt-1 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">{property.price}</p>
                </div>

                <Button href={property.href} className="px-6 py-3 lg:px-8 lg:py-4">
                  View Details
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
