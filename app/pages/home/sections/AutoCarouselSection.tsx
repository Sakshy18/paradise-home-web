import { Container } from "@/components/ui/container";
import { clientTestimonials } from "@/lib/data/home";

const loopedTestimonials = [...clientTestimonials, ...clientTestimonials];

export function AutoCarouselSection() {
  return (
    <section className="bg-paradise-surface py-12 lg:py-16">
      <Container>
        <div className="mb-6 text-center lg:mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-paradise-gray-700">Testimonials</p>
          <h2 className="font-display mt-2 text-3xl leading-tight text-paradise-dark lg:text-4xl">What Our Clients Say</h2>
        </div>

        <div className="overflow-hidden">
          <ul className="carousel-track flex w-max gap-4 motion-reduce:animate-none">
            {loopedTestimonials.map((item, index) => (
              <li
                key={`${item.id}-${index}`}
                className="w-[300px] shrink-0 rounded-2xl bg-white p-6 shadow-[0_10px_24px_rgba(5,4,14,0.08)] sm:w-[360px]"
              >
                <p className="text-sm leading-7 text-paradise-dark/80">“{item.quote}”</p>
                <div className="mt-5 border-t border-paradise-gray-100 pt-4">
                  <p className="font-semibold text-paradise-dark">{item.name}</p>
                  <p className="text-sm text-paradise-gray-700">{item.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
