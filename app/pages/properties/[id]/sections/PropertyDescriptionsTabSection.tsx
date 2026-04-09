import { MotionReveal } from "@/components/ui/motion-reveal";
import { SuspenseImage } from "@/components/ui/suspense-image";
import { type PropertyDetailSpec } from "@/lib/data/property-details";

type PropertyDescriptionsTabSectionProps = {
  property: PropertyDetailSpec;
};

export function PropertyDescriptionsTabSection({ property }: PropertyDescriptionsTabSectionProps) {
  return (
    <div className="space-y-12">
      <MotionReveal delay={0.05} className="space-y-6 text-[16px] font-light leading-[1.55] tracking-[-0.02em] text-paradise-dark">
        {property.descriptionParagraphs.map((paragraph, index) => (
          <p key={`${property.id}-paragraph-${index}`}>{paragraph}</p>
        ))}
      </MotionReveal>

      <MotionReveal delay={0.1} className="space-y-4">
        <h3 className="text-[18px] font-medium leading-[1.55] tracking-[-0.02em] text-paradise-dark">Details</h3>

        <div className="border border-paradise-gray-200">
          {property.detailsRows.map((row) => (
            <div
              key={`${property.id}-${row.leftLabel}-${row.rightLabel}`}
              className="grid grid-cols-1 border-b border-paradise-gray-200 last:border-b-0 md:grid-cols-2"
            >
              <div className="flex items-start justify-between gap-4 border-b border-paradise-gray-200 p-6 text-[14px] leading-[1.5] tracking-[-0.02em] text-paradise-dark md:border-b-0 md:border-r">
                <p className="font-medium">{row.leftLabel}</p>
                <p className="text-right font-light">{row.leftValue}</p>
              </div>
              <div className="flex items-start justify-between gap-4 p-6 text-[14px] leading-[1.5] tracking-[-0.02em] text-paradise-dark">
                <p className="font-medium">{row.rightLabel}</p>
                <p className="text-right font-light">{row.rightValue}</p>
              </div>
            </div>
          ))}
        </div>
      </MotionReveal>

      <MotionReveal delay={0.05} className="space-y-4">
        <h3 className="text-[18px] font-medium leading-[1.55] tracking-[-0.02em] text-paradise-dark">Location</h3>
        <div className="relative h-[300px] overflow-hidden bg-[#f7f7f7] md:h-[420px]">
          <SuspenseImage
            src={property.locationImage}
            alt={`${property.title} location`}
            fill
            sizes="(max-width: 1024px) 100vw, 816px"
            className="object-cover"
          />
        </div>
      </MotionReveal>
    </div>
  );
}
