import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock, ShieldCheck, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { env } from "@/lib/env";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-mahogany-dark text-ivory">
      <div className="absolute inset-0">
        <div className="ken-burns absolute inset-0">
          <Image
            src="/images/Hero.webp"
            alt="Warm linen towel, orchid flower, basalt stone and eucalyptus at Sasinan Thai Massage & Spa"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-mahogany-dark/80 via-mahogany-dark/55 to-mahogany-dark/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-mahogany-dark/75 via-mahogany-dark/20 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-64px)] max-w-7xl flex-col justify-center px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
        <p className="flex items-center gap-2.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] sm:tracking-[0.36em] text-gold-soft">
          <Sparkles size={14} aria-hidden="true" />
          Authentic Thai Spa · Sherwood, Brisbane
        </p>

        <h1 className="mt-5 max-w-4xl font-display text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.05] text-balance">
          Traditional Thai Massage &amp; Luxury Spa in{" "}
          <span className="italic text-gold-soft">Sherwood.</span>
        </h1>

        <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-ivory/85 text-pretty">
          Sawasdee kha — certified Thai therapists, signature spa rituals, and
          HICAPS-eligible remedial therapy at 4/675 Sherwood Rd.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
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
            href="/services"
            variant="outline"
            size="lg"
            className="border-ivory/60 text-ivory hover:bg-ivory hover:text-mahogany-dark"
          >
            Explore Treatments
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm text-ivory/90">
          <a
            href={env.business.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-gold-soft transition-colors"
          >
            <Star size={14} className="text-gold" fill="currentColor" aria-hidden="true" />
            4.8 (160 Google Reviews)
          </a>
          <span className="hidden h-4 w-px bg-ivory/25 sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-gold" aria-hidden="true" />
            Health Fund Rebates
          </span>
          <span className="hidden h-4 w-px bg-ivory/25 sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} className="text-gold" aria-hidden="true" />
            Open 7 Days
          </span>
        </div>
      </div>
    </section>
  );
}
