import { Container } from "@/components/ui/container";
import { SuspenseImage } from "@/components/ui/suspense-image";
import { propertyTypes } from "@/lib/data/home";

export function ScrollablePropertiesSection() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <Container className="max-w-none px-4 sm:px-6 lg:px-12">
        <h2 className="mb-8 text-[36px] font-bold leading-[1.26] tracking-[-0.02em] text-paradise-dark lg:mb-12 lg:text-[48px]">
          Type Of Properties
        </h2>

        <div className="overflow-x-auto pb-2 no-scrollbar">
          <ul className="flex min-w-max snap-x snap-mandatory gap-4 sm:gap-6 lg:gap-8">
            {propertyTypes.map((propertyType) => (
              <li key={propertyType.id} className="group w-[280px] shrink-0 snap-start sm:w-[340px] lg:w-[400px]">
                <div className="relative h-[360px] overflow-hidden bg-[#f7f7f7] sm:h-[420px] lg:h-[500px]">
                  <SuspenseImage
                    src={propertyType.image}
                    alt={propertyType.label}
                    fill
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 400px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-[18px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark transition-colors duration-300 group-hover:text-paradise-gray-700 lg:mt-4 lg:text-[20px]">
                  {propertyType.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
