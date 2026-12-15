import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { env } from "@/lib/env";

const FACTS = [
  {
    value: "4.8 / 5",
    label: "160 Google Reviews",
    href: env.business.googleMapsUrl,
  },
  { value: "25", label: "Treatments & Packages" },
  { value: "7", label: "Days a Week" },
  { value: "HICAPS", label: "Health Fund Rebates" },
];

export function About() {
  return (
    <section className="bg-mahogany-dark text-ivory py-20 sm:py-28 overflow-hidden">
      <Container size="wide">
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-2 items-center">
          <div className="relative">
            <div className="relative aspect-[4/3] sm:aspect-[4/4.2] rounded-3xl overflow-hidden shadow-2xl border border-gold/20">
              <Image
                src="/images/welcome.jpg"
                alt="The Sasinan Thai Spa team in traditional purple Thai attire welcoming guests at the Sherwood entrance"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 hidden sm:block aspect-square w-40 rounded-2xl overflow-hidden shadow-2xl border-4 border-mahogany-dark">
              <Image
                src="/images/facebook/788438723_1599292331794635_4325161768094017562_n.png"
                alt="Warm oil back massage with a wooden candle and hot basalt stones"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold-soft mb-4">
              About Sasinan Thai Spa
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium leading-tight text-balance">
              A warm Thai welcome in the heart of{" "}
              <span className="italic text-gold-soft">Sherwood</span>.
            </h2>
            <p className="mt-6 text-ivory/80 leading-relaxed text-pretty">
              Sawasdee kha — welcome to Sasinan Thai Massage &amp; Spa. Our
              Sherwood sanctuary brings together certified Thai therapists,
              quality spa products and the warmth of traditional Thai
              hospitality.
            </p>
            <p className="mt-4 text-ivory/80 leading-relaxed text-pretty">
              We believe in the balance of energy flow, relaxation and feeling
              truly cared for. Every treatment is shaped around your comfort,
              from Traditional Thai Massage and aromatic oil rituals to our
              signature spa packages.
            </p>
            <p className="mt-4 text-ivory/80 leading-relaxed text-pretty">
              Our Remedial Therapy department is led by{" "}
              <strong className="font-semibold text-gold-soft">Dean</strong>,
              offering tailored hands-on therapy with{" "}
              <strong className="font-semibold text-gold-soft">
                Private Health Fund Rebates Available
              </strong>{" "}
              for eligible treatments.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:gap-8">
              {FACTS.map((f) => (
                <div key={f.label}>
                  <div className="font-display text-3xl sm:text-4xl text-gold-soft tabular-nums">
                    {f.href ? (
                      <a
                        href={f.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gold transition-colors"
                      >
                        {f.value}
                      </a>
                    ) : (
                      f.value
                    )}
                  </div>
                  <div className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.18em] text-ivory/60">
                    {f.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/services" variant="secondary">
                Explore Treatments
              </Button>
              <Button
                href="/services?category=remedial"
                variant="outline"
                className="border-ivory/50 text-ivory hover:bg-ivory hover:text-mahogany-dark"
              >
                Remedial Therapy
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
