import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Image, Car, LayoutGrid } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import HorizontalShowcase from "../components/HorizontalShowcase";
import BookCta from "../components/BookCta";
import OdometerText from "../components/OdometerText";
import { fleet } from "../data/fleet";
import usePageMeta from "../hooks/usePageMeta";

const categories = ["All", "Fleet", "Airport Transfers", "Local Transportation", "Chauffeur Service"];

const galleryImages = [
  { src: "/assets/fleet/club-wagon.jpg", alt: "Club Wagon passenger van", category: "Fleet" },
  { src: "/assets/fleet/suburban.jpg", alt: "Suburban SUV", category: "Fleet" },
  { src: "/assets/fleet/toyota-highlander.avif", alt: "Toyota Highlander SUV", category: "Fleet" },
  { src: "/assets/fleet/toyota-avalon.jpg", alt: "Toyota Avalon sedan", category: "Fleet" },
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
  { src: "/assets/fleet/toyota-highlander.avif", alt: "Toyota Highlander SUV" },
  { src: "/assets/about/chauffeur-vehicle.jpg", alt: "Chauffeur Service" },
  { src: "/assets/services/train-station.jpg", alt: "Train Station Transfer" },
  { src: "/assets/fleet/sedan.jpg", alt: "Executive Sedan" },
];

const galleryStats = [
  { icon: Image, value: `${galleryImages.length}`, label: "Photos" },
  { icon: Car, value: `${fleet.length}`, label: "Vehicles" },
  { icon: LayoutGrid, value: `${categories.length - 1}`, label: "Categories" },
];

export default function Gallery() {
  usePageMeta(
    "Photo Gallery | Princeton Car Services",
    "Browse photos of our fleet, airport transfers, local transportation, and chauffeur service.",
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === activeCategory);

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });

  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="Our fleet, transfers, and chauffeur service"
        image="/assets/fleet/vehicle-fallback.jpg"
      />

      <HorizontalShowcase images={showcaseImages} />

      {/* Gallery at a glance */}
      <section ref={statsRef} className="bg-charcoal py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-3 gap-4">
          {galleryStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="flex flex-col items-center text-center gap-2 py-3"
              >
                <div className="w-10 h-10 rounded-full bg-brand-red/15 flex items-center justify-center">
                  <stat.icon size={18} className="text-brand-red" />
                </div>
                <OdometerText
                  text={stat.value}
                  start={statsInView}
                  className="text-white font-bold text-lg"
                />
                <span className="text-neutral-400 text-xs">{stat.label}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Photo Gallery */}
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

      {/* Booking CTA */}
      <BookCta
        image="/assets/fleet/suburban.jpg"
        title="Like what you see?"
        subtitle="Book one of these vehicles for your next ride with Princeton Car Services."
      />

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
