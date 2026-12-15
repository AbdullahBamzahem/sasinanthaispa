"use client";

import { useState } from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { isAddOnService, type Service } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { RespectNotice } from "@/components/ui/RespectNotice";
import { formatDuration, formatPriceWithCurrency } from "@/lib/format";
import { env } from "@/lib/env";

export function BookCard({ service }: { service: Service }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = service.variants[selectedIndex];
  const addOn = isAddOnService(service);

  return (
    <aside className="rounded-3xl bg-mahogany-dark text-ivory p-6 sm:p-8 lg:sticky lg:top-28 shadow-xl border border-gold/20">
      <p className="text-xs uppercase tracking-[0.25em] text-gold-soft">
        Ready when you are
      </p>
      <h2 className="mt-3 font-display text-3xl">Book this treatment</h2>

      {service.variants.length > 1 && (
        <div className="mt-6">
          <p className="mb-2.5 text-[11px] uppercase tracking-[0.2em] text-ivory/55">
            Choose duration
          </p>
          <div className="grid grid-cols-2 gap-2">
            {service.variants.map((v, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={`${v.durationMin}-${v.priceAud}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={active}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs transition-colors ${
                    active
                      ? "border-gold bg-gold text-mahogany-dark font-semibold"
                      : "border-ivory/20 text-ivory/85 hover:border-gold/60"
                  }`}
                >
                  <span>{v.durationLabel}</span>
                  <span className="tabular-nums">
                    {formatPriceWithCurrency(v.priceAud)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-6 border-y border-ivory/10">
        <div className="flex items-baseline justify-between py-4">
          <span className="text-ivory/65 text-sm">Duration</span>
          <span className="font-semibold">
            {addOn ? selected.durationLabel : formatDuration(selected.durationMin)}
          </span>
        </div>
        <div className="flex items-baseline justify-between border-t border-ivory/10 py-4">
          <span className="text-ivory/65 text-sm">Price</span>
          <span className="font-display text-2xl text-gold-soft tabular-nums">
            {addOn ? "+" : ""}
            {formatPriceWithCurrency(selected.priceAud)}
          </span>
        </div>
      </div>

      {service.healthFundEligible && (
        <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-gold-soft">
          <ShieldCheck size={15} aria-hidden="true" />
          Private Health Fund Rebates Available
        </p>
      )}

      {service.note && (
        <p className="mt-4 rounded-xl border border-ivory/10 bg-ivory/5 p-3 text-xs leading-relaxed text-ivory/70">
          {service.note}
        </p>
      )}

      <Button
        href={env.freshaUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant="secondary"
        size="lg"
        className="w-full mt-6"
      >
        Book Now
        <ArrowUpRight size={17} aria-hidden="true" />
      </Button>
      <p className="mt-3 text-xs text-ivory/55 text-center">
        Opens Fresha, our secure online booking partner.
      </p>

      <RespectNotice tone="dark" className="mt-5" />
    </aside>
  );
}
