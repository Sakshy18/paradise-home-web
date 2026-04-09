"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type FilterId = "location" | "categories" | "type" | "size";
type MenuId = FilterId | "sort";

type FilterOption = {
  label: string;
  count?: number;
};

const propertyFilters: { id: FilterId; label: string }[] = [
  { id: "location", label: "Location" },
  { id: "categories", label: "Categories" },
  { id: "type", label: "Type" },
  { id: "size", label: "Size" },
];

const filterOptions: Record<FilterId, FilterOption[]> = {
  location: [
    { label: "Downtown", count: 24 },
    { label: "Riverside", count: 19 },
    { label: "Uptown", count: 14 },
    { label: "Suburban", count: 28 },
  ],
  categories: [
    { label: "Apartments", count: 36 },
    { label: "Villas", count: 28 },
    { label: "Houses", count: 16 },
    { label: "Flats", count: 70 },
  ],
  type: [
    { label: "Residential", count: 52 },
    { label: "Commercial", count: 21 },
    { label: "Industrial", count: 14 },
    { label: "Mixed-Use", count: 11 },
  ],
  size: [
    { label: "0 - 1200 sqft", count: 18 },
    { label: "1200 - 2500 sqft", count: 26 },
    { label: "2500 - 4000 sqft", count: 14 },
    { label: "4000+ sqft", count: 8 },
  ],
};

const sortOptions = ["Price: Low to High", "Price: High to Low", "Newest", "Oldest"] as const;

function ArrowIcon({ direction = "down" }: { direction?: "down" | "up" }) {
  const rotation = direction === "down" ? "" : "rotate-180";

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

function FilterIcon({ active }: { active: boolean }) {
  const iconSet = active ? "light" : "dark";

  return (
    <span className="relative size-6" aria-hidden="true">
      <Image src={`/images/svg/filter-icon/${iconSet}-vector-753.svg`} alt="" aria-hidden="true" width={6} height={2} className="absolute left-[3px] top-[8px] h-[2px] w-[6px]" />
      <Image src={`/images/svg/filter-icon/${iconSet}-vector-754.svg`} alt="" aria-hidden="true" width={8} height={2} className="absolute left-[3px] top-[16px] h-[2px] w-[8px]" />
      <Image src={`/images/svg/filter-icon/${iconSet}-vector-757.svg`} alt="" aria-hidden="true" width={6} height={2} className="absolute left-[15px] top-[16px] h-[2px] w-[6px]" />
      <Image src={`/images/svg/filter-icon/${iconSet}-vector-758.svg`} alt="" aria-hidden="true" width={8} height={2} className="absolute left-[13px] top-[8px] h-[2px] w-[8px]" />
      <Image src={`/images/svg/filter-icon/${iconSet}-ellipse-323.svg`} alt="" aria-hidden="true" width={8} height={8} className="absolute left-[12px] top-[12px] size-[8px]" />
      <Image src={`/images/svg/filter-icon/${iconSet}-ellipse-324.svg`} alt="" aria-hidden="true" width={8} height={8} className="absolute left-[4px] top-[4px] size-[8px]" />
    </span>
  );
}

function FilterDropdown({
  options,
  selectedOptions,
  onToggleOption,
}: {
  options: FilterOption[];
  selectedOptions: string[];
  onToggleOption: (value: string) => void;
}) {
  return (
    <div className="absolute left-0 right-0 top-[calc(100%+1px)] z-20 border border-paradise-gray-200 bg-white p-6 shadow-[0_12px_30px_-20px_rgba(5,4,14,0.35)]">
      <ul className="space-y-5">
        {options.map((option) => {
          const checked = selectedOptions.includes(option.label);

          return (
            <li key={option.label}>
              <label className="flex cursor-pointer items-center justify-between gap-4 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
                <span className="flex items-center gap-4">
                  <span className="relative">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleOption(option.label)}
                      className="peer size-7 appearance-none rounded-[8px] border-2 border-[#c2c2c2] bg-white checked:border-paradise-dark checked:bg-paradise-dark"
                    />
                    <Image
                      src="/images/svg/filter-icon/check.svg"
                      alt=""
                      aria-hidden="true"
                      width={14}
                      height={10}
                      className="pointer-events-none absolute left-1/2 top-1/2 h-[10px] w-[14px] -translate-x-1/2 -translate-y-1/2 opacity-0 invert peer-checked:opacity-100"
                    />
                  </span>
                  <span>{option.label}</span>
                </span>
                {option.count ? <span>({option.count})</span> : null}
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type PropertiesFilterControlsProps = {
  totalResults: number;
};

export function PropertiesFilterControls({ totalResults }: PropertiesFilterControlsProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [selectedSort, setSelectedSort] = useState<(typeof sortOptions)[number]>("Price: Low to High");
  const [selectedFilters, setSelectedFilters] = useState<Record<FilterId, string[]>>({
    location: [],
    categories: [],
    type: [],
    size: [],
  });

  const controlsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!controlsRef.current) {
        return;
      }

      const target = event.target;
      if (target instanceof Node && !controlsRef.current.contains(target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleFilterOption = (filterId: FilterId, value: string) => {
    setSelectedFilters((previous) => {
      const filterValues = previous[filterId];
      const exists = filterValues.includes(value);

      return {
        ...previous,
        [filterId]: exists ? filterValues.filter((item) => item !== value) : [...filterValues, value],
      };
    });
  };

  const handleToggleMenu = (menuId: MenuId) => {
    setOpenMenu((previous) => (previous === menuId ? null : menuId));
  };

  return (
    <div ref={controlsRef} className="mb-8 flex flex-col gap-4 lg:mb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">Showing 1–10 of {totalResults} results</p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            aria-expanded={isFilterOpen}
            onClick={() => {
              setIsFilterOpen((value) => {
                const nextValue = !value;
                if (!nextValue) {
                  setOpenMenu(null);
                }
                return nextValue;
              });
            }}
            className={`inline-flex h-[48px] items-center gap-2 border px-6 py-3 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paradise-dark focus-visible:ring-offset-2 ${
              isFilterOpen
                ? "border-paradise-dark bg-paradise-dark text-white"
                : "border-paradise-gray-200 bg-white text-paradise-dark hover:bg-paradise-dark hover:!text-white"
            }`}
          >
            <FilterIcon active={isFilterOpen} />
            Filter
          </button>

          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "sort"}
              onClick={() => handleToggleMenu("sort")}
              className="inline-flex h-[48px] items-center gap-2 border border-paradise-gray-200 bg-white px-6 py-3 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark"
            >
              Sort By Price
              <ArrowIcon direction={openMenu === "sort" ? "up" : "down"} />
            </button>

            {openMenu === "sort" ? (
              <div className="absolute right-0 top-[calc(100%+1px)] z-20 min-w-[250px] border border-paradise-gray-200 bg-white p-2 shadow-[0_12px_30px_-20px_rgba(5,4,14,0.35)]">
                <ul>
                  {sortOptions.map((option) => (
                    <li key={option}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSort(option);
                          setOpenMenu(null);
                        }}
                        className={`flex w-full items-center justify-between px-3 py-2 text-left text-[16px] leading-[1.5] tracking-[-0.02em] transition-colors duration-200 hover:bg-paradise-surface ${
                          selectedSort === option ? "font-medium text-paradise-dark" : "font-light text-paradise-gray-700"
                        }`}
                      >
                        {option}
                        {selectedSort === option ? <span className="text-[14px]">Selected</span> : null}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {isFilterOpen ? (
        <div className="grid gap-4 lg:grid-cols-4">
          {propertyFilters.map((filter) => (
            <div key={filter.id} className="relative">
              <button
                type="button"
                aria-expanded={openMenu === filter.id}
                onClick={() => handleToggleMenu(filter.id)}
                className="inline-flex h-[48px] w-full items-center justify-between border border-paradise-gray-200 bg-white px-4 py-3 text-left text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark"
              >
                {filter.label}
                <ArrowIcon direction={openMenu === filter.id ? "up" : "down"} />
              </button>

              {openMenu === filter.id ? (
                <FilterDropdown
                  options={filterOptions[filter.id]}
                  selectedOptions={selectedFilters[filter.id]}
                  onToggleOption={(value) => toggleFilterOption(filter.id, value)}
                />
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
