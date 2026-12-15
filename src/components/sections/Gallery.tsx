import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PHOTOS = [
  {
    src: "/images/gallery/gallery-beds.jpg",
    alt: "Twin treatment beds dressed with towels and flowers at Sasinan Thai Spa",
  },
  {
    src: "/images/gallery/gallery-reception.jpg",
    alt: "Warm lounge seating and chandeliers in the Sasinan Thai Spa reception",
  },
  {
    src: "/images/gallery/gallery-room.jpg",
    alt: "Candlelit Thai treatment room with carved wall panels and fresh flowers",
  },
  {
    src: "/images/gallery/gallery-lounge.jpg",
    alt: "Sasinan Thai Spa reception desk with orchids and soft gold lighting",
  },
  {
    src: "/images/gallery/gallery-facial.jpg",
    alt: "Gentle facial massage with warm oil at Sasinan Thai Spa",
  },
  {
    src: "/images/gallery/gallery-products.jpg",
    alt: "Spa oil, candle and herbal bowl prepared for a treatment",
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
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md bg-white"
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
