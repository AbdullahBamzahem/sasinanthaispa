import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PHOTOS = [
  {
    src: "/images/Hero.webp",
    alt: "Warm linen towel, orchid flower, basalt stone and eucalyptus sprig",
    className: "col-span-2 aspect-[16/9]",
  },
  {
    src: "/images/facebook/788438723_1599292331794635_4325161768094017562_n.png",
    alt: "Oil back massage with a wooden candle and hot basalt stones",
    className: "aspect-[4/3]",
  },
  {
    src: "/images/facebook/925808184_28493948533611626_7116264990117244785_n.png",
    alt: "Gentle facial care and massage",
    className: "aspect-[4/3]",
  },
  {
    src: "/images/facebook/935794254_2161529394468568_3363692402008156551_n.png",
    alt: "Therapist applying deep pressure to the neck, shoulders and upper back",
    className: "aspect-[4/3]",
  },
  {
    src: "/images/welcome.jpg",
    alt: "The Sasinan Thai Spa team welcoming guests in traditional purple Thai attire",
    className: "aspect-[4/3]",
  },
  {
    src: "/images/front.jpg",
    alt: "Sasinan Thai Massage & Spa storefront at 4/675 Sherwood Rd",
    className: "aspect-[4/3]",
  },
];

export function Gallery() {
  return (
    <section className="bg-ivory-warm py-20 sm:py-28">
      <Container size="wide">
        <SectionHeading
          eyebrow="Gallery"
          title={
            <>
              A glimpse inside our{" "}
              <span className="italic text-gold-dark">Sherwood spa.</span>
            </>
          }
          subtitle="Real photographs of our venue, team and treatments — from the welcoming entrance to warm oil and hot stone rituals."
        />

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {PHOTOS.map((p) => (
            <div
              key={p.src}
              className={`group relative overflow-hidden rounded-2xl shadow-md bg-white ${p.className}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-mahogany-dark/0 group-hover:bg-mahogany-dark/15 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
