import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionReveal } from "@/components/ui/motion-reveal";

const blogPosts = [
  {
    id: "market-trends-2026",
    title: "Market Trends to Watch Before Buying in 2026",
    excerpt:
      "A practical breakdown of inventory shifts, mortgage sentiment, and location signals that matter most for buyers.",
  },
  {
    id: "home-tour-checklist",
    title: "Home Tour Checklist for First-Time Buyers",
    excerpt:
      "Use this field-tested walkthrough checklist to compare properties consistently and avoid missing important details.",
  },
  {
    id: "pricing-guide",
    title: "How to Evaluate Property Pricing with Confidence",
    excerpt:
      "Understand comparables, neighborhood premiums, and negotiation room before making your next offer.",
  },
] as const;

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <MotionReveal direction="up">
          <PageHero title="Blog" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
        </MotionReveal>

        <MotionReveal direction="left" delay={0.04}>
          <section className="bg-white px-4 pb-20 sm:px-6 lg:px-[100px]">
            <div className="mx-auto grid w-full max-w-[1240px] gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <article key={post.id} className="border border-paradise-gray-200 p-6">
                  <h2 className="text-[24px] font-bold leading-[1.25] tracking-[-0.02em] text-paradise-dark">{post.title}</h2>
                  <p className="mt-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">{post.excerpt}</p>
                </article>
              ))}
            </div>
          </section>
        </MotionReveal>
      </main>
    </div>
  );
}
