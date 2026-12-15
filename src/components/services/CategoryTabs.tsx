"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import {
  CATEGORY_LABEL,
  CATEGORY_ORDER,
  SERVICES,
  type ServiceCategory,
} from "@/data/services";
import { formatDurationShort, formatPrice } from "@/lib/format";
import { ServiceCard } from "./ServiceCard";

type FilterCategory = ServiceCategory | "all";

const TABS: FilterCategory[] = ["all", ...CATEGORY_ORDER];

const LABEL: Record<FilterCategory, string> = {
  all: "All",
  ...CATEGORY_LABEL,
};

function isCategory(value: string | null): value is ServiceCategory {
  return Boolean(value && (CATEGORY_ORDER as string[]).includes(value));
}

export function CategoryTabs() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");

  const categoryParam = searchParams.get("category");
  const active: FilterCategory = isCategory(categoryParam)
    ? categoryParam
    : "all";

  function selectTab(tab: FilterCategory) {
    const url =
      tab === "all"
        ? pathname
        : `${pathname}?category=${encodeURIComponent(tab)}`;
    router.replace(url, { scroll: false });
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      if (active !== "all" && s.category !== active) return false;
      if (!q) return true;
      const haystack = [
        s.name,
        CATEGORY_LABEL[s.category],
        s.shortDescription,
        ...s.variants.flatMap((v) => [
          v.durationLabel,
          `${v.durationMin} min`,
          `${v.durationMin}m`,
          formatDurationShort(v.durationMin),
          formatPrice(v.priceAud),
          `$${v.priceAud}`,
        ]),
        ...(s.options?.flatMap((o) => [o.name, o.breakdown]) ?? []),
        ...(s.healthFundEligible ? ["health fund", "hicaps", "remedial"] : []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [active, query]);

  return (
    <div>
      <div className="mx-auto max-w-xl">
        <label htmlFor="treatment-search" className="sr-only">
          Search treatments, durations or package options
        </label>
        <div className="relative">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-teak-muted"
            aria-hidden="true"
          />
          <input
            id="treatment-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search treatments, durations or package options…"
            className="w-full rounded-full border border-teak/20 bg-white/80 py-3.5 pl-11 pr-11 text-sm text-ink placeholder:text-ink-muted/70 shadow-sm focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-muted hover:bg-mahogany/5 hover:text-mahogany transition-colors"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-2.5">
        {TABS.map((tab) => {
          const isActive = active === tab;
          return (
            <button
              type="button"
              key={tab}
              onClick={() => selectTab(tab)}
              aria-pressed={isActive}
              className={`rounded-full px-4 py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] transition-colors border ${
                isActive
                  ? "bg-mahogany-dark text-ivory border-mahogany-dark shadow-sm"
                  : "bg-white/50 text-mahogany border-teak/15 hover:border-gold-dark hover:text-gold-dark"
              }`}
            >
              {LABEL[tab]}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-xs uppercase tracking-[0.18em] text-ink-muted">
        Showing {filtered.length} of {SERVICES.length} treatments &amp; packages
      </p>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-teak/15 bg-white/60 p-10 text-center">
          <p className="font-display text-2xl text-mahogany-dark">
            No treatments match your search.
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Try a different keyword, or clear the search to browse all 25
            treatments and packages.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-5 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-mahogany-dark hover:bg-gold-soft transition-colors"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
