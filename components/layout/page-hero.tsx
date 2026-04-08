import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  title: string;
  breadcrumbs: BreadcrumbItem[];
};

export function PageHero({ title, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-paradise-dark px-4 py-20 text-center text-white sm:px-6 lg:px-[100px] lg:py-[120px]">
      <h1 className="text-[40px] font-bold leading-[1.26] tracking-[-0.02em] text-white lg:text-[48px]">{title}</h1>
      <nav aria-label="Breadcrumb" className="mt-2">
        <ol className="flex items-center justify-center gap-1 text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-white">
          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <li key={`${item.label}-${index}`} className="flex items-center gap-1">
                {item.href && !isLast ? (
                  <Link href={item.href} className="transition-[opacity,transform] duration-300 hover:-translate-y-0.5 hover:opacity-70">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
                )}

                {!isLast ? (
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4">
                    <path
                      d="m8 6 4 4-4 4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : null}
              </li>
            );
          })}
        </ol>
      </nav>
    </section>
  );
}
