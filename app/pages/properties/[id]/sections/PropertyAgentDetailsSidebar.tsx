import { MotionReveal } from "@/components/ui/motion-reveal";
import { SuspenseImage } from "@/components/ui/suspense-image";
import { type PropertyDetailSpec } from "@/lib/data/property-details";

type PropertyAgentDetailsSidebarProps = {
  property: PropertyDetailSpec;
};

export function PropertyAgentDetailsSidebar({ property }: PropertyAgentDetailsSidebarProps) {
  return (
    <MotionReveal
      delay={0.1}
      direction="right"
      className="self-start border border-paradise-gray-100 bg-white p-4 shadow-[0_32px_64px_0_rgba(0,0,0,0.06)] lg:sticky lg:top-8"
    >
      <p className="text-[18px] font-medium leading-[1.55] tracking-[-0.02em] text-paradise-dark">Agent Details</p>

      <div className="mt-6 border-b border-paradise-gray-200 pb-4">
        <div className="flex items-start gap-4">
          <div className="relative size-16 overflow-hidden bg-white">
            <SuspenseImage src={property.agent.avatar} alt={property.agent.name} fill sizes="64px" className="object-cover" />
          </div>
          <div>
            <p className="text-[20px] font-medium leading-[1.5] tracking-[-0.02em] text-paradise-dark">{property.agent.name}</p>
            <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-gray-700">{property.agent.role}</p>
          </div>
        </div>
      </div>

      <form className="mt-6 space-y-4">
        <label className="block space-y-1">
          <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Name</span>
          <input
            type="text"
            defaultValue={property.agent.formDefaults.name}
            className="h-12 w-full border border-paradise-gray-200 bg-white px-4 text-[14px] font-light text-paradise-dark focus:border-paradise-dark focus:outline-none"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Email Address</span>
          <input
            type="email"
            defaultValue={property.agent.formDefaults.email}
            className="h-12 w-full border border-paradise-gray-200 bg-white px-4 text-[14px] font-light text-paradise-dark focus:border-paradise-dark focus:outline-none"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Phone Number</span>
          <input
            type="tel"
            defaultValue={property.agent.formDefaults.phone}
            className="h-12 w-full border border-paradise-gray-200 bg-white px-4 text-[14px] font-light text-paradise-dark focus:border-paradise-dark focus:outline-none"
          />
        </label>

        <label className="block space-y-1">
          <span className="sr-only">Message</span>
          <textarea
            rows={5}
            maxLength={100}
            placeholder="Message"
            className="w-full resize-none border border-paradise-gray-200 bg-white p-4 text-[14px] font-light text-paradise-dark placeholder:text-[#a1a1a1] focus:border-paradise-dark focus:outline-none"
          />
          <span className="block text-right text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">0/100</span>
        </label>

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center bg-paradise-dark text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-white"
        >
          Send Enquiry
        </button>
      </form>
    </MotionReveal>
  );
}
