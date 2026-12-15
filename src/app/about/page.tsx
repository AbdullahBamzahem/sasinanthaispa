import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { RespectNotice } from "@/components/ui/RespectNotice";
import { env } from "@/lib/env";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Sasinan Thai Massage & Spa in Sherwood, Brisbane — certified Thai therapists, quality spa products, traditional Thai hospitality and a Remedial Therapy department led by Dean with Private Health Fund Rebates.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Traditional Thai hospitality",
    body: "Sawasdee kha — from the moment you arrive, our team welcomes you with the warmth and care of authentic Thai hospitality in a calm Sherwood setting.",
  },
  {
    title: "Quality products & skilled hands",
    body: "Our certified Thai therapists use quality spa products and time-honoured techniques, shaping every treatment around your comfort and relaxation.",
  },
  {
    title: "Professional, respectful care",
    body: "We are committed to a safe, respectful environment for every guest and our team. Our treatments are strictly professional therapeutic spa services.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-12 sm:pt-16 pb-14 sm:pb-20 bg-mahogany-dark text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/welcome.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-mahogany-dark/85 via-mahogany-dark/80 to-mahogany-dark" />
        </div>
        <Container className="relative text-center">
          <p className="text-xs uppercase tracking-[0.32em] text-gold-soft">
            Our story
          </p>
          <h1 className="mt-4 mx-auto max-w-4xl font-display text-4xl sm:text-6xl font-medium text-balance">
            Sawasdee kha — welcome to{" "}
            <span className="italic text-gold-soft">Sasinan Thai Spa.</span>
          </h1>
          <p className="mt-5 mx-auto max-w-2xl text-ivory/80 text-sm sm:text-base text-pretty">
            An authentic Thai massage and spa sanctuary in the heart of
            Sherwood, Brisbane — created for relaxation, comfort and genuine
            Thai care.
          </p>
        </Container>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:gap-14 lg:grid-cols-[1fr_1.05fr] items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-gold/25">
              <Image
                src="/images/welcome.jpg"
                alt="The Sasinan Thai Spa team in traditional purple Thai attire welcoming guests at the entrance"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-dark mb-3">
                About Sasinan Thai Massage &amp; Spa
              </p>
              <h2 className="font-display text-3xl sm:text-5xl text-mahogany-dark leading-tight text-balance">
                A neighbourhood Thai sanctuary in{" "}
                <span className="italic text-gold-dark">Sherwood.</span>
              </h2>
              <p className="mt-5 text-ink-muted leading-relaxed text-pretty">
                At Sasinan Thai Massage &amp; Spa, we bring together certified
                Thai therapists, quality spa products and the spirit of Thai
                hospitality. Our philosophy is simple: we want every guest to
                feel relaxed, cared for and restored from the inside out.
              </p>
              <p className="mt-4 text-ink-muted leading-relaxed text-pretty">
                From Traditional Thai Massage and aromatic oil rituals to warm
                candle, hot stone and herbal treatments, every service is
                delivered with attention to your comfort. We believe in the
                balance of energy flow and relaxation, and our therapists tailor
                each session to how you feel on the day.
              </p>
              <p className="mt-4 text-ink-muted leading-relaxed text-pretty">
                Our dedicated Remedial Therapy department is led by{" "}
                <strong className="font-semibold text-mahogany-dark">Dean</strong>,
                offering tailored hands-on therapy with{" "}
                <strong className="font-semibold text-mahogany-dark">
                  Private Health Fund Rebates Available
                </strong>{" "}
                for eligible treatments.
              </p>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-gold-dark/30 bg-gold/10 px-4 py-2 text-xs font-medium text-mahogany-dark">
                <ShieldCheck size={15} className="text-gold-dark" aria-hidden="true" />
                Private Health Fund Rebates Available
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  href={env.freshaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  Book Now
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
                <Button href="/services" variant="outline">
                  Explore Treatments
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ivory-warm py-16 sm:py-24">
        <Container>
          <h2 className="font-display text-3xl sm:text-5xl text-mahogany-dark text-center text-balance">
            What we hold ourselves to.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                className="rounded-3xl bg-white/70 border border-teak/10 p-7 h-full shadow-sm"
              >
                <div className="text-5xl font-display italic text-gold-dark">
                  0{i + 1}
                </div>
                <h3 className="mt-4 font-display text-2xl text-mahogany-dark">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed text-pretty">
                  {v.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 max-w-3xl mx-auto">
            <RespectNotice />
          </div>
        </Container>
      </section>
    </>
  );
}
