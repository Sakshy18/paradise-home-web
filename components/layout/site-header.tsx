"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { primaryNavigation } from "@/lib/data/navigation";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  const pathname = usePathname();

  const isActiveLink = (href: string) => {
    if (href === "#") {
      return false;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="border-b border-paradise-gray-100 bg-white">
      <Container>
        <div className="flex min-h-20 items-center gap-4 py-4">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Paradise home">
            <Image src="/images/svg/paradise-logo.svg" alt="Paradise" width={193} height={31} priority />
          </Link>

          <div className="ml-auto hidden items-center gap-8 lg:flex">
            <nav aria-label="Primary">
              <ul className="flex items-center justify-end gap-2 text-base font-light tracking-[-0.02em] text-paradise-gray-700">
                {primaryNavigation.map((item) => (
                  <li key={item.label}>
                    <Link
                      className={`inline-flex items-center rounded-md px-3 py-2 transition-colors duration-200 ${
                        isActiveLink(item.href)
                          ? "font-semibold text-paradise-dark underline decoration-paradise-dark decoration-2 underline-offset-[8px]"
                          : "text-paradise-gray-700 hover:text-paradise-dark"
                      }`}
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </Container>
    </header>
  );
}
