import Link from "next/link";
import { ArrowUpRight, Phone, Menu } from "lucide-react";
import { env } from "@/lib/env";

export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-gold/25 bg-mahogany-dark/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md shadow-[0_-8px_24px_rgba(38,18,13,0.25)]">
      <div className="flex items-center gap-2">
        <a
          href={env.freshaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gold px-4 py-3 text-sm font-semibold uppercase tracking-wider text-mahogany-dark shadow-sm active:scale-[0.98] transition-transform"
        >
          Book Now
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a
          href={`tel:${env.business.phone}`}
          aria-label={`Call Sasinan Thai Spa on ${env.business.phoneDisplay}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3.5 py-3 text-xs font-semibold uppercase tracking-wider text-gold-soft active:scale-[0.98] transition-transform"
        >
          <Phone size={15} aria-hidden="true" />
          Call
        </a>
        <Link
          href="/services"
          aria-label="Browse treatment menu"
          className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3.5 py-3 text-xs font-semibold uppercase tracking-wider text-gold-soft active:scale-[0.98] transition-transform"
        >
          <Menu size={15} aria-hidden="true" />
          Menu
        </Link>
      </div>
    </div>
  );
}
