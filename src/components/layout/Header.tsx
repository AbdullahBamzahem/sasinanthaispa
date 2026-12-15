"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";
import { LogoWordmark } from "./LogoMark";
import { Button } from "@/components/ui/Button";
import { env } from "@/lib/env";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Treatments" },
  { href: "/services?category=remedial", label: "Remedial" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function isActive(href: string) {
    const base = href.split("?")[0];
    if (base === "/") return pathname === "/";
    if (href.includes("?category=remedial")) return false;
    return pathname === base || pathname.startsWith(`${base}/`);
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-mahogany-dark/95 backdrop-blur-md border-b border-gold/20 shadow-lg shadow-mahogany-dark/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <Link
            href="/"
            aria-label="Sasinan Thai Massage & Spa — Home"
            className="shrink-0"
            onClick={() => setOpen(false)}
          >
            <LogoWordmark tone="light" />
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative text-sm uppercase tracking-[0.16em] transition-colors whitespace-nowrap",
                    "text-ivory/85 hover:text-gold-soft",
                    active && "text-gold-soft",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-1.5 left-1/2 h-px bg-gold transition-all duration-300",
                      active ? "w-6 -translate-x-1/2" : "w-0 -translate-x-1/2",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              href={env.freshaUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              className="px-3 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs whitespace-nowrap"
            >
              Book Now
              <ArrowUpRight size={13} aria-hidden="true" />
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden text-ivory p-1.5 -mr-1"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[45] lg:hidden bg-mahogany-dark"
          >
            <div className="flex h-full flex-col items-center justify-center gap-6 px-8 pt-16">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 + i * 0.04 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl text-ivory hover:text-gold-soft transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 flex flex-col items-center gap-3">
                <Button
                  href={env.freshaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                >
                  Book Now on Fresha
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
                <a
                  href={`tel:${env.business.phone}`}
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-gold-soft hover:text-gold transition-colors"
                >
                  <Phone size={15} aria-hidden="true" />
                  Call {env.business.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
