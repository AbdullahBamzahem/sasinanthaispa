import Link from "next/link";
import {
  CATEGORY_DESCRIPTION,
  CATEGORY_LABEL,
  CATEGORY_ORDER,
  SERVICES,
  isAddOnService,
} from "@/data/services";
import { formatPrice } from "@/lib/format";

export function PriceList() {
  return (
    <div className="rounded-3xl border border-gold/20 bg-mahogany-dark p-6 sm:p-10 lg:p-12 text-ivory shadow-xl">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-soft mb-3">
          At a glance
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-ivory">
          Quick Price &amp; Duration Guide
        </h2>
        <p className="mt-3 text-xs uppercase tracking-[0.24em] text-ivory/55">
          All prices in AUD ($)
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {CATEGORY_ORDER.map((cat) => {
          const items = SERVICES.filter((s) => s.category === cat);
          if (items.length === 0) return null;
          return (
            <section key={cat} aria-labelledby={`price-cat-${cat}`}>
              <div className="mb-4">
                <h3
                  id={`price-cat-${cat}`}
                  className="font-display text-2xl sm:text-3xl text-gold-soft"
                >
                  {CATEGORY_LABEL[cat]}
                </h3>
                <p className="mt-1 text-sm text-ivory/60">
                  {CATEGORY_DESCRIPTION[cat]}
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-ivory/10 bg-ivory/[0.03]">
                <table className="w-full text-sm">
                  <thead className="hidden sm:table-header-group">
                    <tr className="border-b border-ivory/10 text-[11px] uppercase tracking-[0.18em] text-ivory/50">
                      <th className="py-3 pl-4 pr-4 text-left font-medium w-[38%]">
                        Treatment
                      </th>
                      <th className="py-3 pl-4 pr-4 text-left font-medium">
                        Duration &amp; price
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((s) => (
                      <tr
                        key={s.slug}
                        className="block border-b border-ivory/10 px-4 py-4 last:border-b-0 sm:table-row sm:px-0 sm:py-0"
                      >
                        <td className="block align-top sm:table-cell sm:py-3.5 sm:pl-4 sm:pr-4">
                          <Link
                            href={`/services/${s.slug}`}
                            className="font-medium text-ivory hover:text-gold-soft transition-colors"
                          >
                            {s.name}
                          </Link>
                          {s.healthFundEligible && (
                            <span className="mt-1 block text-[11px] font-medium text-gold-soft/80">
                              Health Fund Rebates Available
                            </span>
                          )}
                          {isAddOnService(s) && (
                            <span className="mt-1 block text-[11px] text-ivory/50">
                              Add-on to Remedial Therapy
                            </span>
                          )}
                        </td>
                        <td className="mt-2.5 block align-top sm:mt-0 sm:table-cell sm:py-3.5 sm:pl-4 sm:pr-4">
                          <div className="flex flex-wrap gap-1.5">
                            {s.variants.map((v) => (
                              <span
                                key={`${v.durationMin}-${v.priceAud}`}
                                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ivory/10 px-2.5 py-1 text-xs"
                              >
                                <span className="text-ivory/65">
                                  {v.durationLabel}
                                </span>
                                <span className="font-semibold text-gold-soft tabular-nums">
                                  {formatPrice(v.priceAud)}
                                </span>
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-8 text-center text-xs text-ivory/50 leading-relaxed">
        Package options and full treatment inclusions are listed on each
        treatment page. Prices are shown in Australian Dollars (AUD).
      </p>
    </div>
  );
}
