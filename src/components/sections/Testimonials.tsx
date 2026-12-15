import { ArrowUpRight, Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { env } from "@/lib/env";

type Testimonial = {
  quote: string;
  meta: string;
  rating: number | null;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "First time trying the premium package with my sisters, had the best massage,body scrub and facial ever!!! The ladies were so sweet with wonderful hands 🙌🏼 Highly recommend!!",
    meta: "5/5 · November 2026 · Google Review",
    rating: 5,
  },
  {
    quote:
      "Been coming here for years Authentic Thai Great staff and service Thank you Natty and Dean.",
    meta: "5/5 · October 2026 · Google Review",
    rating: 5,
  },
  {
    quote:
      "Bella did an incredible massage to loosen the knots and tight spots and I always walk away feeling so much better than walking in. Highly recommend Sasinan.",
    meta: "5/5 · December 2024 · Google Review",
    rating: 5,
  },
  {
    quote:
      "I just love Sasinan Thai Spa - I have been coming for years now and always leave feeling like I’m walking on a cloud!",
    meta: "February 2024 · Google Review",
    rating: null,
  },
];

export function Testimonials() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <Container size="wide">
        <SectionHeading
          eyebrow="Google Reviews"
          title={
            <>
              What our guests{" "}
              <span className="italic text-gold-dark">say.</span>
            </>
          }
        />

        <div className="mt-8 flex justify-center">
          <a
            href={env.business.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-medium text-mahogany-dark hover:bg-gold/20 transition-colors"
          >
            <Star size={15} className="text-gold-dark" fill="currentColor" aria-hidden="true" />
            4.8 ★ from 160 Google Reviews
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={i}
              className="relative flex h-full flex-col rounded-3xl border border-teak/10 bg-white/75 p-6 sm:p-8 shadow-sm"
            >
              <Quote
                className="text-gold/50"
                size={34}
                strokeWidth={1.2}
                aria-hidden="true"
              />
              <blockquote className="mt-3 flex-1 font-display text-xl sm:text-2xl leading-snug text-mahogany-dark text-pretty">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-teak/10 pt-4">
                {t.rating && (
                  <div className="mb-2 flex gap-0.5 text-gold-dark" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={14}
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                )}
                <div className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                  {t.meta}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={env.business.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-mahogany-dark hover:text-gold-dark transition-colors"
          >
            Read all 160 reviews on Google
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
