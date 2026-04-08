import Image from "next/image";
import Link from "next/link";

import { primaryNavigation } from "@/lib/data/navigation";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="border-b border-paradise-gray-100 bg-white">
      <Container>
        <div className="flex min-h-20 items-center gap-4 py-4">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Paradise home">
            <Image src="/images/svg/paradise-logo.svg" alt="Paradise" width={193} height={31} priority />
          </Link>

          <div className="ml-auto hidden items-center gap-8 lg:flex">
            <nav aria-label="Primary">
              <ul className="flex items-center justify-end gap-8 text-base font-light tracking-[-0.02em] text-paradise-dark">
                {primaryNavigation.map((item) => (
                  <li key={item.label}>
                    <Link className="transition-opacity hover:opacity-70" href={item.href}>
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
