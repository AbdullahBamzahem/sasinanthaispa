import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, ShieldCheck, Tag } from "lucide-react";
import {
  CATEGORY_LABEL,
  getHighestPrice,
  getLowestPrice,
  isAddOnService,
  type Service,
} from "@/data/services";
import { Container } from "@/components/ui/Container";
import { formatDuration, formatPrice } from "@/lib/format";

export function ServiceHero({ service }: { service: Service }) {
  const addOn = isAddOnService(service);
  const lowest = getLowestPrice(service);
  const highest = getHighestPrice(service);
  const sorted = [...service.variants].sort(
    (a, b) => a.durationMin - b.durationMin,
  );
  const first = sorted[0];
  const last = sorted[sorted.length - 1];

  const durationLabel = addOn
    ? first.durationLabel
    : sorted.length === 1
      ? formatDuration(first.durationMin)
      : `${formatDuration(first.durationMin)} – ${formatDuration(last.durationMin)}`;

  const priceLabel = addOn
    ? `+${formatPrice(lowest)} / ${first.durationMin} min`
    : sorted.length === 1
      ? formatPrice(lowest)
      : `${formatPrice(lowest)} – ${formatPrice(highest)}`;

  return (
    <section className="relative pt-10 sm:pt-14 pb-14 sm:pb-20 bg-mahogany-dark text-ivory overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={service.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mahogany-dark/85 via-mahogany-dark/75 to-mahogany-dark" />
      </div>

      <Container className="relative">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-ivory/70 hover:text-gold-soft transition-colors"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          All treatments
        </Link>

        <p className="mt-7 text-xs uppercase tracking-[0.3em] text-gold-soft">
          {CATEGORY_LABEL[service.category]}
        </p>

        <h1 className="mt-3 max-w-3xl font-display text-4xl sm:text-6xl font-medium leading-[1.05] text-balance">
          {service.name}
        </h1>

        <p className="mt-5 max-w-2xl text-base sm:text-lg text-ivory/85 leading-relaxed text-pretty">
          {service.shortDescription}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-ivory/5 px-4 py-2 text-sm backdrop-blur">
            <Clock size={14} className="text-gold" aria-hidden="true" />
            {durationLabel}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-ivory/5 px-4 py-2 text-sm backdrop-blur tabular-nums">
            <Tag size={14} className="text-gold" aria-hidden="true" />
            {priceLabel}
          </span>
          {service.healthFundEligible && (
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-2 text-sm font-medium text-gold-soft">
              <ShieldCheck size={14} aria-hidden="true" />
              Health Fund Rebates Available
            </span>
          )}
        </div>
      </Container>
    </section>
  );
}
