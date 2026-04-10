import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SuspenseImage } from "@/components/ui/suspense-image";

export function TourHouseSection() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <Container>
        <h2 className="text-[36px] font-bold leading-[1.26] tracking-[-0.02em] text-paradise-dark lg:text-[48px]">
          Let’s Tour And See Our House
        </h2>

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          <article className="group">
            <div className="relative h-[520px] overflow-hidden bg-white sm:h-[680px] lg:h-[850px]">
              <SuspenseImage
                src="/images/png/tour-house-1.jpg"
                alt="Modern bedroom interior"
                fill
                sizes="(max-width: 1024px) 100vw, 604px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <h3 className="mt-4 text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">Fill Out the Form</h3>
            <p className="mt-2 max-w-[604px] text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-gray-700">
              At the beginning, we will ask you for some basic information. With these, we will check that our
              requirements for project implementation are met.
            </p>
          </article>

          <article className="group lg:pt-40">
            <div className="relative h-[520px] overflow-hidden bg-white sm:h-[680px] lg:h-[850px]">
              <SuspenseImage
                src="/images/png/tour-house-2.jpg"
                alt="Cozy living room interior"
                fill
                sizes="(max-width: 1024px) 100vw, 604px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <h3 className="mt-4 text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">Let&apos;s Meet Together</h3>
            <p className="mt-2 max-w-[604px] text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-gray-700">
              Meet us and see what you will receive in 99 days. During the meeting we will sign the contract and
              finalise the transaction.
            </p>
          </article>
        </div>

        <div className="mt-8 flex justify-center lg:mt-12">
          <Button href="/pages/contact-us">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
