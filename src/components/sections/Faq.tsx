"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import { RESPECT_NOTICE } from "@/lib/env";

export const FAQS = [
  {
    question: "Where are you located and is parking available?",
    answer:
      "We are at Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075, Australia. If you have any questions about parking or access, please call us on 0413 766 355 and we will be happy to help.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Tap any Book Now button to book instantly online through Fresha, or call us on 0413 766 355 during opening hours: Monday to Saturday 9:00 am – 6:00 pm, and Sunday 10:00 am – 6:00 pm.",
  },
  {
    question: "Are Private Health Fund rebates available?",
    answer:
      "Yes — Private Health Fund Rebates are available for eligible Remedial Therapy treatments with our remedial therapist Dean (HICAPS/Health Fund rebates). Please let us know when booking if you would like to use a health fund rebate.",
  },
  {
    question: "What is the difference between Traditional Thai Massage and Oil Massage?",
    answer:
      "Traditional Thai Massage is performed fully clothed without oil and combines passive stretching, acupressure and rhythmic compression. Oil massage uses warm oil and flowing strokes on the skin, with pressure tailored to your comfort.",
  },
  {
    question: "When is Maternity Massage suitable?",
    answer:
      "Maternity Massage is available from 14 weeks of pregnancy. Please advise how many weeks along you are when booking so we can prepare appropriate positioning and pressure for you.",
  },
  {
    question: "Respect & Spa Etiquette",
    answer: `${RESPECT_NOTICE} Our team provides professional therapeutic treatments only, and we appreciate your respect and kindness during every visit.`,
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-ivory-warm py-20 sm:py-28">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Good to know"
          title={
            <>
              Frequently asked{" "}
              <span className="italic text-gold-dark">questions.</span>
            </>
          }
        />

        <div className="mt-10 divide-y divide-teak/10 border-y border-teak/10">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.question}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-gold-dark"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-xl text-mahogany-dark text-pretty">
                    {f.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 rounded-full border border-mahogany/20 p-1.5 text-mahogany"
                  >
                    <Plus size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-ink-muted leading-relaxed text-pretty">
                        {f.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
      <FaqJsonLd items={FAQS} />
    </section>
  );
}
