import { SuspenseImage } from "@/components/ui/suspense-image";

export function ContactFormSection() {
  return (
    <section className="bg-paradise-surface px-4 py-20 sm:px-6 lg:px-[100px]">
      <div className="mx-auto grid w-full max-w-[1240px] gap-12 xl:grid-cols-[604px_minmax(0,1fr)]">
        <div className="relative h-[540px] overflow-hidden bg-white">
          <SuspenseImage
            src="/images/png/contact-bedroom.png"
            alt="Bedroom interior"
            fill
            className="object-cover object-[62%_52%]"
            sizes="(max-width: 1279px) 100vw, 604px"
          />
        </div>

        <form
          className="flex h-[540px] flex-col border border-paradise-gray-100 bg-white p-4 shadow-[0px_32px_64px_-12px_rgba(0,0,0,0.06)]"
          aria-label="Contact form"
        >
          <div className="space-y-4">
            <InputField label="Name" placeholder="Alexa Smith" />
            <InputField label="Email Address" placeholder="alexa.smith@example.com" />
            <InputField label="Phone Number" placeholder="(406) 555-0120" />
            <div className="flex flex-col items-end gap-1">
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Message"
                className="mt-1 h-[138px] w-full resize-none border border-paradise-gray-200 px-4 py-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark placeholder:text-[#a1a1a1] focus:border-paradise-dark focus:outline-none"
              />
              <p className="text-right text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">0/100</p>
            </div>
          </div>

          <button
            type="submit"
            className="mt-auto flex w-full items-center justify-center bg-paradise-dark px-8 py-4 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-white transition-[background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_12px_28px_-16px_rgba(5,4,14,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paradise-dark focus-visible:ring-offset-2 active:translate-y-0"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

function InputField({ label, placeholder }: { label: string; placeholder: string }) {
  const id = label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="h-[72px]">
      <label htmlFor={id} className="block text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={label === "Email Address" ? "email" : label === "Phone Number" ? "tel" : "text"}
        placeholder={placeholder}
        className="mt-1 h-12 w-full border border-paradise-gray-200 px-4 py-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark placeholder:text-[#a1a1a1] focus:border-paradise-dark focus:outline-none"
      />
    </div>
  );
}
