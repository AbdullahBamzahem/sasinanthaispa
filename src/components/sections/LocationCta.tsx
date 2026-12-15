import Image from "next/image";
import { MapPin, Phone, Clock, ArrowUpRight, Navigation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { env } from "@/lib/env";

export function LocationCta() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    "Sasinan Thai Spa, Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075",
  )}`;

  return (
    <section className="bg-mahogany-dark text-ivory py-20 sm:py-28">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] items-center">
          <div className="relative aspect-[4/3] lg:aspect-[4/4.4] overflow-hidden rounded-3xl border border-gold/20 shadow-2xl">
            <Image
              src="/images/front.jpg"
              alt="Sasinan Thai Massage & Spa storefront at 4/675 Sherwood Rd"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <SectionHeading
              align="left"
              invert
              eyebrow="Visit us"
              title={
                <>
                  Find us at{" "}
                  <span className="italic text-gold-soft">
                    4/675 Sherwood Rd.
                  </span>
                </>
              }
              subtitle="Tucked into Sherwood, just a short drive from Graceville, Corinda, Jindalee and Brisbane's inner south."
            />

            <div className="mt-8 space-y-4">
              <div className="flex gap-3">
                <div className="shrink-0 rounded-full bg-gold/15 p-2.5 text-gold">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/55 mb-1">
                    Address
                  </div>
                  <p className="text-sm leading-relaxed">
                    {env.business.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="shrink-0 rounded-full bg-gold/15 p-2.5 text-gold">
                  <Clock size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/55 mb-1">
                    Opening hours
                  </div>
                  <p className="text-sm leading-relaxed">
                    Monday – Saturday: 9:00 am – 6:00 pm
                    <br />
                    Sunday: 10:00 am – 6:00 pm
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="shrink-0 rounded-full bg-gold/15 p-2.5 text-gold">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-ivory/55 mb-1">
                    Phone
                  </div>
                  <a
                    href={`tel:${env.business.phone}`}
                    className="text-sm hover:text-gold-soft transition-colors"
                  >
                    {env.business.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                href={env.freshaUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                Book Now
                <ArrowUpRight size={18} aria-hidden="true" />
              </Button>
              <Button
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                className="border-ivory/50 text-ivory hover:bg-ivory hover:text-mahogany-dark"
              >
                <Navigation size={16} aria-hidden="true" />
                Directions on Google Maps
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
