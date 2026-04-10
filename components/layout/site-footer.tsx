import { type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

import { primaryNavigation } from "@/lib/data/navigation";
import { Container } from "@/components/ui/container";

function SocialIcon({ label, href, children }: { label: string; href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex size-12 items-center justify-center rounded-full bg-paradise-dark text-white transition-[background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_12px_26px_-14px_rgba(0,0,0,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paradise-dark focus-visible:ring-offset-2 active:translate-y-0"
    >
      {children}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-white pb-6 pt-20">
      <Container>
        <div className="text-center">
          <p className="text-[18px] font-light leading-[1.55] tracking-[-0.02em] text-paradise-dark">(229) 555-0109</p>
          <p className="mt-2 text-[36px] font-bold leading-[1.29] text-paradise-dark">info@paradise.com</p>
          <p className="mt-2 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
            3891 Ranchview Dr. Richardson, California 62639
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <SocialIcon label="Facebook" href="https://www.facebook.com">
              <Image src="/images/svg/facebook.svg" alt="" aria-hidden="true" width={22} height={22} className="size-7 object-contain" />
            </SocialIcon>
            <SocialIcon label="Twitter" href="https://x.com">
              <Image src="/images/svg/twitter.svg" alt="" aria-hidden="true" width={20} height={20} className="size-5 object-contain" />
            </SocialIcon>
            <SocialIcon label="Instagram" href="https://www.instagram.com">
              <Image src="/images/svg/instagram.svg" alt="" aria-hidden="true" width={22} height={22} className="size-7 object-contain" />
            </SocialIcon>
          </div>
        </div>

        <div className="mt-12 border-b border-paradise-gray-200 pb-6 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
          <div className="flex flex-col gap-4 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-6 lg:justify-start">
              {primaryNavigation.map((item) => (
                <Link key={item.label} href={item.href} className="transition-colors duration-200 hover:text-black">
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 lg:justify-end">
              <Link href="/pages/privacy-policy" className="transition-colors duration-200 hover:text-black">
                Privacy Policy
              </Link>
              <Link href="/pages/privacy-policy" className="transition-colors duration-200 hover:text-black">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>

        <p className="pt-6 text-center text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
          Copyright © 2026 Paradise, All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
}
