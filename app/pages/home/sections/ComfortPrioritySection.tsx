import { Container } from "@/components/ui/container";

const comfortItems = [
  {
    id: "comfort-space",
    title: "Comfort and Space",
    description: "It is a long established fact that a reader will be distracted by the readable content.",
    icon: "bed",
  },
  {
    id: "verified-platform",
    title: "Verified Platform",
    description: "It is a long established fact that a reader will be distracted by the readable content.",
    icon: "check",
  },
  {
    id: "customer-support",
    title: "Customer Support",
    description: "It is a long established fact that a reader will be distracted by the readable content.",
    icon: "support",
  },
  {
    id: "best-platform",
    title: "Best Platform",
    description: "It is a long established fact that a reader will be distracted by the readable content.",
    icon: "desktop",
  },
  {
    id: "guaranteed-service",
    title: "Guaranteed Service",
    description: "It is a long established fact that a reader will be distracted by the readable content.",
    icon: "shield",
  },
  {
    id: "best-market-price",
    title: "Best Market Price",
    description: "It is a long established fact that a reader will be distracted by the readable content.",
    icon: "dollar",
  },
] as const;

type IconName = (typeof comfortItems)[number]["icon"];

function FeatureIcon({ name }: { name: IconName }) {
  if (name === "bed") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 12h18v6h-2v-3H5v3H3v-6z" />
        <path d="M5 12V9a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3" />
        <path d="M12 12V9a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3" />
      </svg>
    );
  }

  if (name === "check") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="m5 12 4 4 10-10" />
      </svg>
    );
  }

  if (name === "support") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 10a8 8 0 0 1 16 0v3a2 2 0 0 1-2 2h-2v-5h4" />
        <path d="M4 10v5h4v-5" />
        <path d="M9 18h6" />
      </svg>
    );
  }

  if (name === "desktop") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M9 20h6M12 17v3" />
      </svg>
    );
  }

  if (name === "shield") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3 5 6v6c0 5 3.6 7.8 7 9 3.4-1.2 7-4 7-9V6l-7-3z" />
        <path d="m9.5 12 2 2 3-3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8M10 10.5c0-1 1-2 2-2s2 1 2 2-1 2-2 2-2 1-2 2 1 2 2 2 2-1 2-2" />
    </svg>
  );
}

export function ComfortPrioritySection() {
  return (
    <section className="bg-paradise-surface pb-20 pt-20 lg:pb-20 lg:pt-40">
      <Container>
        <h2 className="text-[36px] font-bold leading-[1.26] tracking-[-0.02em] text-paradise-dark lg:text-[48px]">
          Your Comfort is Our Priority
        </h2>

        <div className="mt-8 grid grid-cols-1 border border-paradise-gray-200 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {comfortItems.map((item, index) => (
            <article
              key={item.id}
              className={`p-6 lg:min-h-[236px] ${index % 3 !== 2 ? "lg:border-r lg:border-paradise-gray-200" : ""} ${index < 3 ? "lg:border-b lg:border-paradise-gray-200" : ""} ${index % 2 === 0 ? "sm:border-r sm:border-paradise-gray-200 lg:border-r lg:border-paradise-gray-200" : ""} ${index < 4 ? "sm:border-b sm:border-paradise-gray-200 lg:border-b-0" : ""}`}
            >
              <div className="inline-flex bg-paradise-dark p-4 text-white">
                <FeatureIcon name={item.icon} />
              </div>
              <h3 className="mt-8 text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">{item.title}</h3>
              <p className="mt-2 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-gray-700">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
