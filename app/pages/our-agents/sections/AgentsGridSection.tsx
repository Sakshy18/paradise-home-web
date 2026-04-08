import { SuspenseImage } from "@/components/ui/suspense-image";

const agents = [
  { id: "darrell-steward", name: "Darrell Steward", role: "Real Estate Agent", image: "/images/png/our-agent-1.jpg" },
  { id: "devon-lane", name: "Devon Lane", role: "Real Estate Agent", image: "/images/png/our-agent-2.jpg" },
  { id: "leslie-alexander", name: "Leslie Alexander", role: "Real Estate Agent", image: "/images/png/our-agent-3.jpg" },
  { id: "jerome-bell", name: "Jerome Bell", role: "Real Estate Agent", image: "/images/png/our-agent-4.jpg" },
  { id: "jane-cooper", name: "Jane Cooper", role: "Real Estate Agent", image: "/images/png/our-agent-5.jpg" },
  { id: "albert-flores", name: "Albert Flores", role: "Real Estate Agent", image: "/images/png/our-agent-6.jpg" },
] as const;

export function AgentsGridSection() {
  return (
    <section className="bg-white px-4 pb-20 sm:px-6 lg:px-[100px]">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {agents.map((agent) => (
          <article key={agent.id} className="group">
            <div className="relative h-[420px] overflow-hidden bg-white sm:h-[480px]">
              <SuspenseImage
                src={agent.image}
                alt={agent.name}
                fill
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <h2 className="mt-4 text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">{agent.name}</h2>
            <p className="mt-2 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-gray-700">{agent.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
