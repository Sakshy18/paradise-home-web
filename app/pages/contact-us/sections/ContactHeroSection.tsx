import Link from "next/link";

export function ContactHeroSection() {
  return (
    <section className="bg-paradise-dark px-4 pb-24 pt-20 text-center text-white sm:px-6 lg:px-[100px] lg:pb-[120px]">
      <h1 className="text-[40px] font-bold leading-[1.26] tracking-[-0.02em] text-white lg:text-[48px]">Contact Us</h1>
      <div className="mt-2 flex items-center justify-center gap-1 text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-white">
        <Link href="/" className="transition-opacity hover:opacity-70">
          Home
        </Link>
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4">
          <path d="m8 6 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <Link href="/pages/contact-us" className="transition-opacity hover:opacity-70">
          Contact Us
        </Link>
      </div>
    </section>
  );
}
