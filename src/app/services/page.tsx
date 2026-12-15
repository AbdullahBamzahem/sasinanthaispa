import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CategoryTabs } from "@/components/services/CategoryTabs";
import { PriceList } from "@/components/services/PriceList";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Treatments & Pricing",
  description:
    "Browse 25 Thai massages, spa packages, hot stone rituals, facials, body scrubs and HICAPS-eligible remedial therapy at Sasinan Thai Massage & Spa in Sherwood, Brisbane. Prices in AUD.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-10 sm:pt-14 pb-14 sm:pb-16 bg-mahogany-dark text-ivory overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-mahogany-dark to-mahogany" />
        <Container className="relative text-center">
          <p className="text-xs uppercase tracking-[0.32em] text-gold-soft">
            The Sasinan Menu
          </p>
          <h1 className="mt-4 font-display text-4xl sm:text-6xl font-medium text-balance">
            Treatments &amp; Pricing in{" "}
            <span className="italic text-gold-soft">Sherwood.</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-ivory/80 text-sm sm:text-base text-pretty">
            25 treatments and packages — from a 30-minute neck and shoulder
            massage to our signature 3h 30m Sasinan Premium Package. Search,
            filter by category and compare durations and prices at a glance.
          </p>
        </Container>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <Container size="wide">
          <Suspense
            fallback={
              <div className="py-16 text-center text-sm text-ink-muted">
                Loading treatments…
              </div>
            }
          >
            <CategoryTabs />
          </Suspense>
        </Container>
      </section>

      <section className="bg-ivory-warm py-16 sm:py-24">
        <Container>
          <PriceList />
        </Container>
      </section>
    </>
  );
}
