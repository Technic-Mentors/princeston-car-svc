import { useState } from "react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import HorizontalShowcase from "../components/HorizontalShowcase";

const categories = ["All", "Fleet", "Airport Transfers", "Local Transportation", "Chauffeur Service"];

const galleryImages = [
  { src: "/assets/fleet/club-wagon.jpg", alt: "Club Wagon passenger van", category: "Fleet" },
  { src: "/assets/fleet/suburban.jpg", alt: "Suburban SUV", category: "Fleet" },
  { src: "/assets/fleet/mkt.jpg", alt: "MKT luxury crossover", category: "Fleet" },
  { src: "/assets/fleet/escape-hybrid.jpg", alt: "Escape Hybrid SUV", category: "Fleet" },
  { src: "/assets/fleet/sedan.jpg", alt: "Sedan", category: "Fleet" },
  { src: "/assets/fleet/toyota.jpg", alt: "Toyota sedan", category: "Fleet" },
  { src: "/assets/hero/home-hero.jpg", alt: "SUV arriving at airport terminal", category: "Airport Transfers" },
  { src: "/assets/hero/reservation-hero.jpg", alt: "Vehicle on the tarmac with departing flight", category: "Airport Transfers" },
  { src: "/assets/services/airport-transfer.jpg", alt: "Airport transfer vehicle", category: "Airport Transfers" },
  { src: "/assets/contact/contact-hero.jpg", alt: "Vehicle and aircraft composition", category: "Airport Transfers" },
  { src: "/assets/services/local-rides.jpg", alt: "Local town ride vehicle", category: "Local Transportation" },
  { src: "/assets/services/train-station.jpg", alt: "Train station transfer", category: "Local Transportation" },
  { src: "/assets/locations/princeton-cityscape.jpg", alt: "Princeton cityscape", category: "Local Transportation" },
  { src: "/assets/about/chauffeur-vehicle.jpg", alt: "Chauffeur opening vehicle door", category: "Chauffeur Service" },
];

const showcaseImages = [
  { src: "/assets/fleet/suburban.jpg", alt: "Suburban SUV" },
  { src: "/assets/services/airport-transfer.jpg", alt: "Airport Transfer" },
  { src: "/assets/fleet/mkt.jpg", alt: "MKT Crossover" },
  { src: "/assets/about/chauffeur-vehicle.jpg", alt: "Chauffeur Service" },
  { src: "/assets/services/train-station.jpg", alt: "Train Station Transfer" },
  { src: "/assets/fleet/sedan.jpg", alt: "Executive Sedan" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="Our fleet, transfers, and chauffeur service"
        image="/assets/fleet/vehicle-fallback.jpg"
      />

      <HorizontalShowcase images={showcaseImages} />

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Take a Look" title="Photo Gallery" />
          </Reveal>

          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  activeCategory === cat
                    ? "bg-brand-red border-brand-red text-white"
                    : "border-neutral-300 text-neutral-600 hover:border-brand-red hover:text-brand-red"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 columns-2 sm:columns-3 gap-4 [column-fill:_balance]">
            {filtered.map((img, i) => (
              <Reveal key={img.src + img.category} delay={(i % 6) * 0.05} className="mb-4 break-inside-avoid">
                <button
                  onClick={() => setLightboxIndex(i)}
                  className="group block w-full rounded-lg overflow-hidden border border-neutral-200"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length)}
        onNext={() => setLightboxIndex((i) => (i + 1) % filtered.length)}
      />
    </>
  );
}
