import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const searchFields = [
  { label: "Location", icon: "⌖" },
  { label: "Property Type", icon: "⌂" },
  { label: "Budget", icon: "$" },
] as const;

type PropertySearchBarProps = {
  className?: string;
};

export function PropertySearchBar({ className = "" }: PropertySearchBarProps) {
  return (
    <form
      action="/pages/properties"
      className={`flex flex-col gap-3 bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)] lg:flex-row lg:items-center lg:gap-6 lg:p-5 ${className}`.trim()}
    >
      <div className="grid flex-1 gap-3 sm:grid-cols-3 lg:gap-2">
        {searchFields.map((field) => (
          <label key={field.label} className="flex h-11 items-center border border-paradise-gray-200 px-4">
            <span className="flex-1 text-sm font-light tracking-[-0.02em] text-paradise-gray-700">{field.label}</span>
            <span aria-hidden="true" className="text-sm text-paradise-dark">
              {field.icon}
            </span>
          </label>
        ))}
      </div>
      <Button variant="solid" className="h-11 px-8 py-2 text-sm font-light">
        Search
      </Button>
    </form>
  );
}

export function SearchSection() {
  return (
    <section className="bg-paradise-surface pb-8 lg:pb-12">
      <Container className="-mt-12 lg:-mt-16">
        <PropertySearchBar />
      </Container>
    </section>
  );
}
