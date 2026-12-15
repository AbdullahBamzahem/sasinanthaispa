import type { Metadata } from "next";
import { ArrowUpRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { env } from "@/lib/env";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Book Online",
  description:
    "Book your Sasinan Thai Massage & Spa appointment instantly online through Fresha, or call 0413 766 355.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <section className="min-h-[70vh] bg-mahogany-dark text-ivory py-20 sm:py-28 flex items-center">
      <meta
        httpEquiv="refresh"
        content={`0; url=${env.freshaUrl}`}
      />
      <Container className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
          Online booking
        </p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-medium text-balance">
          Taking you to <span className="italic text-gold-soft">Fresha…</span>
        </h1>
        <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-ivory/80">
          You are being redirected to Fresha, our secure online booking partner.
          If you are not redirected automatically, use the button below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            href={env.freshaUrl}
            variant="secondary"
            size="lg"
          >
            Continue to Fresha
            <ArrowUpRight size={17} aria-hidden="true" />
          </Button>
          <Button
            href={`tel:${env.business.phone}`}
            variant="outline"
            size="lg"
            className="border-ivory/50 text-ivory hover:bg-ivory hover:text-mahogany-dark"
          >
            <Phone size={16} aria-hidden="true" />
            Call {env.business.phoneDisplay}
          </Button>
        </div>
      </Container>
    </section>
  );
}
