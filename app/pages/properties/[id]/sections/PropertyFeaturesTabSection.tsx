import Image from "next/image";

const amenities = [
  {
    leftLabel: "Parking",
    leftIcon: "/images/svg/property-feature-parking.svg",
    rightLabel: "Private Lift",
    rightIcon: "/images/svg/property-feature-private-lift.svg",
  },
  {
    leftLabel: "Indoor Games",
    leftIcon: "/images/svg/property-feature-indoor-games.svg",
    rightLabel: "Gym",
    rightIcon: "/images/svg/property-feature-gym.svg",
  },
  {
    leftLabel: "Swimming Pool",
    leftIcon: "/images/svg/property-feature-swimming-pool.svg",
    rightLabel: "Security",
    rightIcon: "/images/svg/property-feature-security.svg",
  },
] as const;

export function PropertyFeaturesTabSection() {
  return (
    <div className="space-y-12">
      <div className="space-y-6 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s
          standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make
          a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing.
        </p>

        <p>
          There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some
          form, by injected humour, or randomised words which don&apos;t look even slightly believable.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[18px] font-medium leading-[1.55] tracking-[-0.02em] text-paradise-dark">Amenities</h3>

        <div className="border border-paradise-gray-200">
          {amenities.map((item, index) => (
            <div
              key={`${item.leftLabel}-${item.rightLabel}`}
              className={`grid grid-cols-1 md:grid-cols-2 ${index < amenities.length - 1 ? "border-b border-paradise-gray-200" : ""}`}
            >
              <div className="flex items-center justify-between gap-4 border-b border-paradise-gray-200 p-6 md:border-b-0 md:border-r md:border-paradise-gray-200">
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">{item.leftLabel}</p>
                <Image src={item.leftIcon} alt="" aria-hidden="true" width={24} height={24} className="size-6" />
              </div>

              <div className="flex items-center justify-between gap-4 p-6">
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">{item.rightLabel}</p>
                <Image src={item.rightIcon} alt="" aria-hidden="true" width={24} height={24} className="size-6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
