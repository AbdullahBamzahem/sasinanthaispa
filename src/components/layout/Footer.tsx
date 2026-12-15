import Link from "next/link";
import {
  Facebook,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Star,
} from "lucide-react";
import { LogoWordmark } from "./LogoMark";
import { env } from "@/lib/env";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-mahogany-dark text-ivory/80">
      <div className="luxe-divider opacity-50" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <LogoWordmark tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
            Authentic Thai massage, warming spa rituals and remedial therapy in
            the heart of Sherwood, Brisbane. Sawasdee kha — we look forward to
            welcoming you.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-gold-soft">
            <ShieldCheck size={14} aria-hidden="true" />
            Private Health Fund Rebates Available
          </div>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={env.business.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ivory/20 p-2.5 text-ivory/80 hover:border-gold hover:text-gold-soft transition"
              aria-label="Sasinan Thai Spa on Facebook"
            >
              <Facebook size={17} />
            </a>
            <a
              href={`tel:${env.business.phone}`}
              className="rounded-full border border-ivory/20 p-2.5 text-ivory/80 hover:border-gold hover:text-gold-soft transition"
              aria-label={`Call ${env.business.phoneDisplay}`}
            >
              <Phone size={17} />
            </a>
            <a
              href={`mailto:${env.business.email}`}
              className="rounded-full border border-ivory/20 p-2.5 text-ivory/80 hover:border-gold hover:text-gold-soft transition"
              aria-label="Email Sasinan Thai Spa"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-gold-soft mb-5">
            Explore
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/services" className="hover:text-gold-soft transition">
                Treatments &amp; Pricing
              </Link>
            </li>
            <li>
              <Link
                href="/services?category=remedial"
                className="hover:text-gold-soft transition"
              >
                Remedial Therapy &amp; Cupping
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gold-soft transition">
                About Sasinan
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold-soft transition">
                Visit &amp; Contact
              </Link>
            </li>
            <li>
              <a
                href={env.freshaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-gold-soft transition"
              >
                Book via Fresha
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-gold-soft mb-5">
            Visit
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>{env.business.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>
                Mon–Sat 9:00 am – 6:00 pm
                <br />
                Sun 10:00 am – 6:00 pm
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
              <a
                href={`tel:${env.business.phone}`}
                className="hover:text-gold-soft transition"
              >
                {env.business.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
              <a
                href={`mailto:${env.business.email}`}
                className="hover:text-gold-soft transition break-all"
              >
                {env.business.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-gold-soft mb-5">
            Reviews &amp; Booking
          </h3>
          <a
            href={env.business.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm hover:text-gold-soft transition"
          >
            <Star size={15} className="text-gold" aria-hidden="true" />
            4.8 ★ from 160 Google Reviews
          </a>
          <div className="mt-4">
            <p className="text-xs text-ivory/55 leading-relaxed">
              Read all 160 reviews on Google Maps, or book instantly online
              through Fresha.
            </p>
          </div>
          <a
            href={env.freshaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-mahogany-dark hover:bg-gold-soft transition"
          >
            Book Now on Fresha
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <div className="mt-5 rounded-xl border border-gold/25 bg-gold/5 p-3 text-xs leading-relaxed text-ivory/70">
            <span className="font-semibold text-gold-soft">
              Professional notice:
            </span>{" "}
            Sasinan Thai Spa does NOT provide any services of a sexual nature
            and asks all our valued clients to respect all our staff.
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/50 text-center sm:text-left">
          <p>
            © {year} {env.business.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/25 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-gold-soft/85">
            Concept Redesign Proposal · Unofficial · Not Indexed
          </p>
        </div>
      </div>
    </footer>
  );
}
