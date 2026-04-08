import Image from "next/image";

const testimonials = [
  {
    id: "alexa",
    name: "Alexa Willians",
    role: "Founder",
    title: "I Really Love This Apartment.",
    text: "It is a long established fact that a reader will be distracted by the readable content.",
    avatar: "/images/png/testimonial-alexa.png",
  },
  {
    id: "marvin",
    name: "Marvin McKinney",
    role: "Entrepreneur",
    title: "This Villa is My Dream and the Dreams Come True.",
    text: "It is a long established fact that a reader will be distracted by the readable content.",
    avatar: "/images/png/testimonial-marvin.png",
  },
  {
    id: "arlene",
    name: "Arlene McCoy",
    role: "Owner",
    title: "I Really Love This Apartment.",
    text: "It is a long established fact that a reader will be distracted by the readable content.",
    avatar: "/images/png/testimonial-alexa.png",
  },
  {
    id: "wade",
    name: "Wade Warren",
    role: "Sales Manager",
    title: "Awesome Team Support, Great",
    text: "It is a long established fact that a reader will be distracted by the readable content.",
    avatar: "/images/png/testimonial-marvin.png",
  },
] as const;

export function WhatClientsSaySection() {
  return (
    <section className="bg-paradise-dark px-4 py-14 sm:px-6 lg:px-[100px] lg:py-20">
      <h2 className="text-[36px] font-bold leading-[1.26] tracking-[-0.02em] text-white lg:text-[48px]">What Our Clients Say&apos;s</h2>

      <div className="mt-8 grid grid-cols-1 border border-[#3a3b3f] lg:mt-12 lg:grid-cols-2">
        {testimonials.map((item, index) => (
          <article
            key={item.id}
            className={`p-6 ${index % 2 === 0 ? "lg:border-r lg:border-[#3a3b3f]" : ""} ${index < 2 ? "lg:border-b lg:border-[#3a3b3f]" : ""} ${index !== testimonials.length - 1 ? "border-b border-[#3a3b3f] lg:border-b-0" : ""}`}
          >
            <div className="mb-3 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Image
                  key={`${item.id}-star-${starIndex}`}
                  src="/images/svg/testimonial-star.svg"
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                />
              ))}
            </div>

            <div className="mb-4 flex items-center gap-3">
              <Image src={item.avatar} alt={item.name} width={50} height={50} className="rounded-full" />
              <div>
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-white">{item.name}</p>
                <p className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">{item.role}</p>
              </div>
            </div>

            <h3 className="text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-white">{item.title}</h3>
            <p className="mt-2 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-[#a1a1a1]">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
