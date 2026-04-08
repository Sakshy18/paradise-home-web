import { SuspenseImage } from "@/components/ui/suspense-image";

export function AboutImageSection() {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-[100px]">
      <div className="relative h-[420px] overflow-hidden bg-white sm:h-[520px] lg:h-[618px]">
        <SuspenseImage
          src="/images/png/about-hero.jpg"
          alt="Luxury bedroom and fireplace interior"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
