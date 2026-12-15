import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Car, ShieldCheck, Navigation, Wrench, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import FleetCard from "../components/FleetCard";
import FAQAccordion from "../components/FAQAccordion";
import Reveal from "../components/Reveal";
import { fleet } from "../data/fleet";
import { fleetFaqs } from "../data/faq";

const fleetStats = [
  { icon: Car, value: `${fleet.length}+`, label: "Vehicle Types" },
  { icon: ShieldCheck, value: "100%", label: "Insured & Bonded" },
  { icon: Navigation, value: "GPS", label: "Equipped Fleet" },
  { icon: Wrench, value: "Daily", label: "Inspected & Cleaned" },
];

export default function Fleet() {
  return (
    <>
      <PageHero
        title="Our Fleet"
        subtitle="Luxury Vehicles"
        image="/assets/services/airport-transfer.jpg"
      />

      {/* Fleet at a glance */}
      <section className="bg-charcoal py-8 sm:py-10">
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
                <span className="text-white font-bold text-lg">{stat.value}</span>
                <span className="text-neutral-400 text-xs">{stat.label}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Premium Vehicles"
              title="A Vehicle for Every Occasion"
              description="From sedans for a single passenger to vans for a full group, every vehicle is insured, bonded, inspected, clean, and GPS-equipped."
              align="center"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fleet.map((vehicle, i) => (
              <Reveal key={vehicle.id} delay={i * 0.06}>
                <FleetCard vehicle={vehicle} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet FAQ */}
      <section className="bg-neutral-50 py-12 sm:py-16 border-t border-neutral-200">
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

      <section className="relative bg-ink py-14 sm:py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/assets/fleet/suburban.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 from-5% via-ink/55 via-35% to-transparent to-65%" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white [text-shadow:_0_2px_14px_rgb(0_0_0_/_85%)]">
              Found the right fit?
            </h2>
            <p className="mt-1 text-neutral-200 text-sm sm:text-base [text-shadow:_0_1px_10px_rgb(0_0_0_/_85%)]">
              Reserve your vehicle for your next trip with Princeton Car Services.
            </p>
          </div>
          <Link
            to="/reservation"
            className="shrink-0 inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Book a Ride <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
