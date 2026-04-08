import Image from "next/image";
import Link from "next/link";

import { primaryNavigation } from "@/lib/data/navigation";

export function AboutTopSection() {
  return (
    <section className="bg-paradise-dark text-white">
      <div className="px-4 py-4 sm:px-6 lg:px-[100px]">
        <div className="flex min-h-16 items-center gap-4">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Paradise home">
            <Image src="/images/svg/paradise-logo-light.svg" alt="Paradise" width={193} height={31} priority />
          </Link>

          <nav aria-label="Primary" className="ml-auto hidden lg:block">
            <ul className="flex items-center justify-end gap-6 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-white">
              {primaryNavigation.map((item) => (
                <li key={item.label}>
                  <Link className="transition-opacity hover:opacity-70" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-8 hidden items-center gap-4 lg:flex">
            <button type="button" className="border border-white px-8 py-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-white">
              Login
            </button>
            <button type="button" className="bg-white px-8 py-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
              Get Started
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 pb-24 pt-20 text-center sm:px-6 lg:px-[100px] lg:pb-[120px]">
        <h1 className="text-[40px] font-bold leading-[1.26] tracking-[-0.02em] text-white lg:text-[48px]">About Us</h1>
        <p className="mt-2 text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-white">Home / About Us</p>
      </div>
    </section>
  );
}
