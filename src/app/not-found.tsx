import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { env } from "@/lib/env";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center bg-mahogany-dark text-ivory py-24">
      <Container className="text-center">
        <p className="font-display italic text-7xl text-gold-soft">404</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-medium text-balance">
          This page could not be found.
        </h1>
        <p className="mt-4 text-ivory/75">
          The page you were looking for is not here. Let&apos;s guide you back
          to somewhere relaxing.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="secondary">
            Back to Home
          </Button>
          <Button
            href="/services"
            variant="outline"
            className="border-ivory/50 text-ivory hover:bg-ivory hover:text-mahogany-dark"
          >
            View Treatments
          </Button>
          <Button
            href={env.freshaUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="border-gold/50 text-gold-soft hover:bg-gold hover:text-mahogany-dark"
          >
            Book on Fresha
            <ArrowUpRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
