import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Info, ShieldCheck } from "lucide-react";
import {
  CATEGORY_LABEL,
  SERVICES,
  getServiceBySlug,
  getRelatedServices,
} from "@/data/services";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceHero } from "@/components/services/ServiceHero";
import { BookCard } from "@/components/services/BookCard";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";

export const dynamic = "force-static";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.shortDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} · Sasinan Thai Massage & Spa Sherwood`,
      description: service.shortDescription,
      images: [{ url: service.image, width: 1600, height: 1200 }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = getRelatedServices(slug, 3);

  return (
    <>
      <ServiceHero service={service} />

      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-gold-dark mb-3">
                {CATEGORY_LABEL[service.category]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-mahogany-dark mb-5">
                What to expect
              </h2>
              <p className="text-ink-muted leading-relaxed text-pretty">
                {service.longDescription}
              </p>

              {service.options && service.options.length > 0 && (
                <div className="mt-10">
                  <h3 className="font-display text-2xl sm:text-3xl text-mahogany-dark mb-4">
                    Package options
                  </h3>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {service.options.map((option) => (
                      <li
                        key={option.name}
                        className="rounded-2xl border border-teak/15 bg-white/70 p-4"
                      >
                        <div className="font-display text-2xl text-gold-dark">
                          {option.name}
                        </div>
                        <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                          {option.breakdown}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-10">
                <h3 className="font-display text-2xl sm:text-3xl text-mahogany-dark mb-4">
                  {service.options ? "Package inclusions & highlights" : "Treatment highlights"}
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className="shrink-0 mt-0.5 text-gold-dark"
                        size={18}
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {service.healthFundEligible && (
                <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm text-mahogany-dark">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <p>
                    <strong>Private Health Fund Rebates Available</strong> for
                    eligible Remedial Therapy treatments with Dean. Please ask
                    us when booking if you would like to use a health fund
                    rebate (HICAPS).
                  </p>
                </div>
              )}

              {service.note && !service.healthFundEligible && (
                <div className="mt-8 flex items-start gap-3 rounded-2xl border border-teak/20 bg-white/60 p-4 text-sm text-ink-muted">
                  <Info
                    size={18}
                    className="mt-0.5 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <p>{service.note}</p>
                </div>
              )}
            </div>

            <BookCard service={service} />
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-ivory-warm py-16 sm:py-20">
          <Container size="wide">
            <h2 className="font-display text-3xl sm:text-4xl text-mahogany-dark text-center mb-10">
              You might also like
            </h2>
            <div className="grid gap-6 sm:gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <ServiceCard key={r.slug} service={r} index={i} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <ServiceJsonLd service={service} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Treatments", url: "/services" },
          { name: service.name, url: `/services/${service.slug}` },
        ]}
      />
    </>
  );
}
