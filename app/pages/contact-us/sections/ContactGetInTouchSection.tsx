import Image from "next/image";

const touchCards = [
  {
    label: "Call us",
    value: "(319) 555-0115",
    icon: "call" as const,
  },
  {
    label: "Address",
    value: "3891 Ranchview Dr. Richardson, California 62639",
    icon: "location" as const,
  },
  {
    label: "Email Us",
    value: "info@paradise.com",
    icon: "email" as const,
  },
] as const;

export function ContactGetInTouchSection() {
  return (
    <section className="bg-paradise-dark px-4 py-20 text-white sm:px-6 lg:px-[100px]">
      <div className="mx-auto max-w-[1240px]">
        <div className="text-center">
          <h2 className="text-[30px] font-bold leading-[1.2] text-white">Get in Touch</h2>
          <p className="mx-auto mt-4 max-w-[760px] text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-white">
            Have a question about listings, tours, or financing options? Our team is here to help you find the right
            property faster and with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {touchCards.map((card) => (
            <article
              key={card.label}
              className="flex min-h-[176px] flex-col items-center justify-center border border-[#3a3b3f] px-6 py-6 text-center transition-[transform,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#5a5b60] hover:bg-white/[0.03]"
            >
              {card.icon === "call" && <CallIcon />}
              {card.icon === "location" && <LocationIcon />}
              {card.icon === "email" && <EmailIcon />}
              <h3 className="mt-4 text-[18px] font-medium leading-[1.55] tracking-[-0.02em] text-white">{card.label}</h3>
              <p className="mt-1 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-white">{card.value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallIcon() {
  return (
    <Image src="/images/svg/contact-call.svg" alt="" aria-hidden="true" width={19} height={19} className="h-[19px] w-[19px]" />
  );
}

function LocationIcon() {
  return (
    <Image
      src="/images/svg/contact-location.svg"
      alt=""
      aria-hidden="true"
      width={16}
      height={21}
      className="h-[21px] w-4 object-contain"
    />
  );
}

function EmailIcon() {
  return (
    <span className="flex size-6 items-center justify-center border border-white">
      <Image src="/images/svg/contact-email.svg" alt="" aria-hidden="true" width={21} height={8} className="h-2 w-[21px]" />
    </span>
  );
}
