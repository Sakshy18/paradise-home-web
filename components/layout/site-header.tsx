import Image from "next/image";

import { primaryNavigation } from "@/lib/data/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="border-b border-paradise-gray-100 bg-white">
      <Container>
        <div className="flex min-h-20 items-center gap-4 py-4">
          <a href="#" className="flex shrink-0 items-center" aria-label="Paradise home">
            <Image src="/images/paradise-logo.svg" alt="Paradise" width={193} height={31} priority />
          </a>

          <nav aria-label="Primary" className="hidden flex-1 lg:block">
            <ul className="flex items-center justify-center gap-6 text-base font-light tracking-[-0.02em] text-paradise-dark">
              {primaryNavigation.map((item) => (
                <li key={item.label}>
                  <a className="transition-opacity hover:opacity-70" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <Button className="hidden px-7 lg:inline-flex">
              <span aria-hidden="true" className="mr-2">
                ○
              </span>
              Login
            </Button>
            <Button variant="solid" className="px-7">
              Get Started
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
