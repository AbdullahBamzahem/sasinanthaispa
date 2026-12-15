"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, ShieldCheck } from "lucide-react";
import {
  CATEGORY_LABEL,
  getLowestPrice,
  isAddOnService,
  type Service,
} from "@/data/services";
import {
  formatDurationShort,
  formatPrice,
} from "@/lib/format";
import { env } from "@/lib/env";

export function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  const addOn = isAddOnService(service);
  const lowest = getLowestPrice(service);
  const priceBadge = addOn
    ? `+${formatPrice(lowest)} / ${service.variants[0].durationMin} min`
    : service.variants.length === 1
      ? formatPrice(lowest)
      : `From ${formatPrice(lowest)}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: (index % 6) * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white/70 border border-teak/10 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <Link
        href={`/services/${service.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        aria-label={`View details for ${service.name}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-ivory-warm">
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mahogany-dark/60 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 rounded-full bg-mahogany-dark/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-soft backdrop-blur">
            {CATEGORY_LABEL[service.category]}
          </div>
          <div className="absolute right-4 top-4 rounded-full bg-ivory/95 px-3 py-1.5 text-xs font-semibold text-mahogany-dark shadow-md tabular-nums">
            {priceBadge}
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-2xl font-medium leading-snug text-mahogany-dark group-hover:text-mahogany transition-colors">
          <Link href={`/services/${service.slug}`}>{service.name}</Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted text-pretty">
          {service.shortDescription}
        </p>

        {service.options && service.options.length > 0 && (
          <p className="mt-3 text-xs text-ink-muted">
            <span className="font-semibold text-mahogany">Options:</span>{" "}
            {service.options.map((o) => o.name).join(" · ")}
          </p>
        )}

        {service.healthFundEligible && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark">
            <ShieldCheck size={14} aria-hidden="true" />
            Health Fund Rebates Available
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Durations and prices">
          {service.variants.map((v) => (
            <span
              key={`${v.durationMin}-${v.priceAud}`}
              className="inline-flex items-center gap-1 rounded-full bg-ivory-warm px-2.5 py-1 text-[11px] font-medium text-mahogany-dark tabular-nums"
            >
              <Clock size={11} className="text-gold-dark" aria-hidden="true" />
              {addOn
                ? `+${v.durationMin}m`
                : formatDurationShort(v.durationMin)}{" "}
              {formatPrice(v.priceAud)}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 pt-1">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-mahogany/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-mahogany hover:bg-mahogany hover:text-ivory transition-colors"
          >
            Details
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <a
            href={env.freshaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-mahogany-dark hover:bg-gold-soft transition-colors"
          >
            Book Now
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
