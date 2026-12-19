import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Car, ShieldCheck, Navigation, Wrench, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import FleetCard from "../components/FleetCard";
import FAQAccordion from "../components/FAQAccordion";
import BookCta from "../components/BookCta";
import OdometerText from "../components/OdometerText";
import Reveal from "../components/Reveal";
import { fleet } from "../data/fleet";
import { fleetFaqs } from "../data/faq";
import { inTownRates } from "../data/rates";
import usePageMeta from "../hooks/usePageMeta";

const fleetStats = [
  { icon: Car, value: `${fleet.length}+`, label: "Vehicle Types" },
  { icon: ShieldCheck, value: "100%", label: "Insured & Bonded" },
  { icon: Navigation, value: "GPS", label: "Equipped Fleet" },
  { icon: Wrench, value: "Daily", label: "Inspected & Cleaned" },
];

const fleetCategories = ["All", ...new Set(fleet.map((v) => v.category))];

export default function Fleet() {
  usePageMeta(
    "Our Fleet | Princeton Car Services",
    "Browse our insured, bonded, and GPS-equipped fleet of sedans, SUVs, and passenger vans for every occasion.",
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const filteredFleet =
    activeCategory === "All" ? fleet : fleet.filter((v) => v.category === activeCategory);

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });

  return (
    <>
      <PageHero
        title="Our Fleet"
        subtitle="Luxury Vehicles"
        image="/assets/services/airport-transfer.jpg"
      />

      {/* Fleet at a glance */}
      <section ref={statsRef} className="bg-charcoal py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {fleetStats.map((stat, i) => (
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

      {/* Vehicle Grid */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Premium Vehicles"
              title="A Vehicle for Every Occasion"
              description="Compare approximate passenger and luggage capacities for our insured, bonded, inspected, clean, and GPS-equipped sedans, SUVs, and vans."
              align="center"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-wrap gap-2">
              {fleetCategories.map((cat) => (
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
          </Reveal>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFleet.map((vehicle, i) => (
              <Reveal key={vehicle.id} delay={i * 0.06}>
                <FleetCard vehicle={vehicle} />
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-neutral-500">
            Passenger counts exclude the driver. Capacities are estimates; luggage space varies by bag size, group size, and vehicle configuration. Please confirm when booking.
          </p>
        </div>
      </section>

      {/* Rates tie-in */}
      <section className="bg-neutral-50 py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Pricing"
              title="What It Costs to Ride"
              description="In-town hourly rates below — full pricing, including out-of-town and airport rates, is on the rates page."
              align="center"
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {inTownRates.map((rate, i) => (
              <Reveal key={rate.vehicle} delay={i * 0.08}>
                <div className="h-full flex flex-col items-center text-center gap-1 bg-white border border-neutral-200 rounded-lg p-6 hover:border-brand-red/40 hover:shadow-lg hover:shadow-black/5 transition-colors">
                  <span className="text-2xl font-bold text-ink">${rate.hourlyRate}</span>
                  <span className="text-xs text-neutral-500 uppercase tracking-wide">per hour</span>
                  <span className="mt-2 text-sm font-semibold text-neutral-700">{rate.vehicle}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-8 text-center">
              <Link
                to="/rates"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors"
              >
                See Full Rates &amp; Pricing <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Fleet FAQ */}
      <section className="bg-white py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="Choosing the Right Vehicle" align="center" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <FAQAccordion items={fleetFaqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Booking CTA */}
      <BookCta
        image="/assets/fleet/suburban.jpg"
        title="Found the right fit?"
        subtitle="Reserve your vehicle for your next trip with Princeton Car Services."
      />
    </>
  );
}
