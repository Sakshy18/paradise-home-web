import Link from "next/link";
import { SuspenseImage } from "@/components/ui/suspense-image";

const agents = [
  {
    id: "darrell-steward",
    name: "Darrell Steward",
    role: "Real Estate Agent",
    image: "/images/png/agent-darrell-steward.jpg",
  },
  {
    id: "devon-lane",
    name: "Devon Lane",
    role: "Real Estate Agent",
    image: "/images/png/agent-devon-lane.jpg",
  },
  {
    id: "leslie-alexander",
    name: "Leslie Alexander",
    role: "Real Estate Agent",
    image: "/images/png/agent-leslie-alexander.jpg",
  },
] as const;

export function OurAgentsSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-[100px] lg:py-20">
      <h2 className="text-[36px] font-bold leading-[1.26] tracking-[-0.02em] text-paradise-dark lg:text-[48px]">Our Agents</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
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
            <h3 className="mt-4 text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">{agent.name}</h3>
            <p className="mt-2 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-gray-700">{agent.role}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 flex justify-center lg:mt-10">
        <Link
          href="/pages/our-agents"
          className="inline-flex items-center justify-center border border-paradise-dark px-8 py-4 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:bg-paradise-dark hover:!text-[#fff] hover:shadow-[0_10px_24px_-14px_rgba(5,4,14,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paradise-dark focus-visible:ring-offset-2 active:translate-y-0"
        >
          View All
        </Link>
      </div>
    </section>
  );
}
