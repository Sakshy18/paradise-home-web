"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { PropertiesFilterControls } from "@/components/ui/properties-filter-controls";
import { SuspenseImage } from "@/components/ui/suspense-image";
import { propertyListings } from "@/lib/data/properties";

const ITEMS_PER_PAGE = 8;
const TOTAL_RESULTS = 60;

function ArrowIcon({ direction = "down" }: { direction?: "down" | "up" | "right" }) {
  const rotation = direction === "down" ? "" : direction === "up" ? "rotate-180" : "-rotate-90";

  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`size-5 stroke-[1.5] text-current ${rotation}`.trim()}
      fill="none"
    >
      <path d="m6 8 4 4 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PropertiesListingSection() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(propertyListings.length / ITEMS_PER_PAGE);
  const pageNumbers = useMemo(() => Array.from({ length: totalPages }, (_, index) => index + 1), [totalPages]);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleListings = propertyListings.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleChangePage = (page: number) => {
    if (page < 1 || page > totalPages) {
      return;
    }

    setCurrentPage(page);
  };

  return (
    <section className="bg-white pb-20 pt-10 lg:pb-24 lg:pt-10">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[100px]">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-1 text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-paradise-dark">
            <li>
              <Link href="/" className="transition-opacity duration-200 hover:opacity-70">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-paradise-dark">
              <ArrowIcon direction="right" />
            </li>
            <li aria-current="page">Properties</li>
          </ol>
        </nav>

        <PropertiesFilterControls totalResults={TOTAL_RESULTS} />

        <div className="grid gap-8 md:grid-cols-2 md:gap-x-8 md:gap-y-10">
          {visibleListings.map((property) => (
            <article key={property.id} className="group">
              <div className="relative h-[260px] overflow-hidden bg-white sm:h-[320px] lg:h-[400px]">
                <SuspenseImage
                  src={property.image}
                  alt={property.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">{property.title}</h2>
                  <p className="mt-1 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">{property.price}</p>
                </div>

                <Link
                  href={`/pages/properties/${property.id}`}
                  className="inline-flex h-[48px] items-center justify-center border border-paradise-dark px-8 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark transition-colors duration-200 hover:bg-paradise-dark hover:text-white"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>

        <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => handleChangePage(currentPage - 1)}
            disabled={currentPage === 1}
            className="inline-flex h-[48px] items-center justify-center border border-paradise-gray-200 bg-white px-8 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            PREV
          </button>

          <div className="flex items-center gap-4">
            {pageNumbers.map((page) => {
              const isActive = page === currentPage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handleChangePage(page)}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex h-[48px] w-[56px] items-center justify-center border text-[16px] font-medium leading-[1.5] tracking-[-0.02em] ${
                    isActive
                      ? "border-paradise-dark bg-paradise-dark text-white"
                      : "border-paradise-gray-200 bg-white text-paradise-dark"
                  }`}
                >
                  {page.toString().padStart(2, "0")}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleChangePage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="inline-flex h-[48px] items-center justify-center bg-paradise-dark px-8 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            NEXT
          </button>
        </nav>
      </div>
    </section>
  );
}
