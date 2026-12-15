import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  ArrowUpRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { RespectNotice } from "@/components/ui/RespectNotice";
import { env } from "@/lib/env";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Visit & Contact",
  description:
    "Visit Sasinan Thai Massage & Spa at Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075. Call 0413 766 355, email sasinanthaispa@gmail.com or book online via Fresha.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative pt-12 sm:pt-16 pb-12 bg-mahogany-dark text-ivory overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-mahogany-dark to-mahogany" />
        <Container className="relative text-center">
          <p className="text-xs uppercase tracking-[0.32em] text-gold-soft">
            Visit us
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-medium text-balance">
            We would love to{" "}
            <span className="italic text-gold-soft">welcome you.</span>
          </h1>
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-ivory/80">
            Find us at Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075 — open 7
            days a week.
          </p>
        </Container>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <Container size="wide">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] items-start">
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="shrink-0 rounded-full bg-mahogany-dark text-gold-soft p-3">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-ink-muted mb-1">
                    Address
                  </div>
                  <div className="text-base text-mahogany-dark leading-relaxed">
                    {env.business.address}
                  </div>
                  <div className="mt-3">
                    <Button
                      href={env.business.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                    >
                      Open in Google Maps
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="shrink-0 rounded-full bg-mahogany-dark text-gold-soft p-3">
                  <Clock size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-ink-muted mb-1">
                    Opening hours
                  </div>
                  <div className="text-base text-mahogany-dark leading-relaxed">
                    Monday – Saturday: 9:00 am – 6:00 pm
                    <br />
                    Sunday: 10:00 am – 6:00 pm
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="shrink-0 rounded-full bg-mahogany-dark text-gold-soft p-3">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-ink-muted mb-1">
                    Phone
                  </div>
                  <a
                    href={`tel:${env.business.phone}`}
                    className="text-base text-mahogany-dark hover:text-gold-dark transition-colors"
                  >
                    {env.business.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="shrink-0 rounded-full bg-mahogany-dark text-gold-soft p-3">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-ink-muted mb-1">
                    Email
                  </div>
                  <a
                    href={`mailto:${env.business.email}`}
                    className="text-base text-mahogany-dark hover:text-gold-dark transition-colors break-all"
                  >
                    {env.business.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="shrink-0 rounded-full bg-mahogany-dark text-gold-soft p-3">
                  <Facebook size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-ink-muted mb-1">
                    Facebook
                  </div>
                  <a
                    href={env.business.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-mahogany-dark hover:text-gold-dark transition-colors"
                  >
                    Sasinan Thai Spa on Facebook
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  href={env.freshaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                >
                  Book Now on Fresha
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Button>
              </div>

              <RespectNotice className="mt-6" />
            </div>

            <div className="min-w-0 w-full overflow-hidden rounded-3xl shadow-xl border border-teak/15 aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <iframe
                title="Sasinan Thai Massage & Spa location on Google Maps"
                src={env.business.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full h-full border-0"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
