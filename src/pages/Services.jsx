import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Plane, TrainFront, Check, Users, Clock, Car, ShieldCheck, Quote } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import HighlightCard from "../components/HighlightCard";
import { services } from "../data/services";
import { airportLocations, trainStationLocations } from "../data/locations";
import { whyChooseUs, testimonials } from "../data/company";

const localRides = services.find((s) => s.id === "local-town-rides");

const whyChooseUsIcons = [Users, Clock, Car, ShieldCheck];

export default function Services() {
  return (
    <>
      <PageHero
        title="Transportation Services"
        subtitle="Reliable and luxurious transportation for all your travel needs."
        image="/assets/services/airport-transfer.jpg"
      />

      <section className="bg-ink py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-6">
          <Reveal>
            <LocationCard
              id="local-town-rides"
              icon={MapPin}
              title="Local Town Rides"
              image="/assets/services/local-rides.jpg"
              description={localRides?.longDescription}
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <Reveal delay={0.08} className="h-full">
              <LocationCard
                id="airport-transfers"
                icon={Plane}
                title="Airport Transportation"
                image="/assets/services/airport-transfer.jpg"
                locations={airportLocations}
              />
            </Reveal>
            <Reveal delay={0.16} className="h-full">
              <LocationCard
                id="train-station-transfers"
                icon={TrainFront}
                title="Train Station Transportation"
                image="/assets/services/train-station.jpg"
                locations={trainStationLocations}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="What Makes Our Service Different"
              align="center"
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseUs.map((item, i) => {
              const Icon = whyChooseUsIcons[i];
              return (
                <Reveal key={item.title} delay={i * 0.08}>
                  <HighlightCard icon={Icon} title={item.title} description={item.description} />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="What Our Customers Say"
              align="center"
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <Reveal key={t.author} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="h-full bg-white border border-neutral-200 rounded-lg p-6 flex flex-col gap-3 hover:border-brand-red/40 hover:shadow-lg hover:shadow-black/5 transition-colors"
                >
                  <Quote size={22} className="text-brand-red/40" />
                  <p className="text-sm text-neutral-700 leading-relaxed flex-1">{t.quote}</p>
                  <p className="text-xs font-semibold text-ink">{t.author}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-ink py-14 sm:py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/services/local-rides.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 from-5% via-ink/55 via-35% to-transparent to-65%" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white [text-shadow:_0_2px_14px_rgb(0_0_0_/_85%)]">
              Ready to book your ride?
            </h2>
            <p className="mt-1 text-neutral-200 text-sm sm:text-base [text-shadow:_0_1px_10px_rgb(0_0_0_/_85%)]">
              Experience premium transportation with Princeton Car Services.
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

function LocationCard({ id, icon: Icon, title, image, locations, description }) {
  const [hovered, setHovered] = useState(false);

  function handleTouchStart() {
    setHovered(true);
  }
  function handleTouchEnd() {
    setTimeout(() => setHovered(false), 1200);
  }

  return (
    <motion.div
      id={id}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      animate={{
        boxShadow: hovered
          ? "0 20px 44px -14px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,48,44,0.4)"
          : "0 0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="h-full scroll-mt-24 grid grid-cols-1 sm:grid-cols-[1fr_1.3fr] rounded-lg overflow-hidden border border-hairline bg-charcoal"
    >
      <div className="h-48 sm:h-full overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
        />
        <motion.div
          animate={{ x: hovered ? "150%" : "-150%" }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] pointer-events-none"
        />
      </div>
      <div className="p-5 sm:p-6 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: hovered ? 1.1 : 1, rotate: hovered ? -6 : 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center shrink-0"
          >
            <Icon size={18} className="text-white" />
          </motion.div>
          <h3 className="text-white font-semibold text-lg">{title}</h3>
        </div>
        <motion.span
          initial={false}
          animate={{ width: hovered ? 24 : 40 }}
          transition={{ duration: 0.3 }}
          className="block h-[2px] bg-brand-red"
        />
        {description && (
          <p className="text-neutral-300 text-sm leading-relaxed">{description}</p>
        )}
        {locations && (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 mt-1">
            {locations.map((loc) => (
              <li key={loc} className="flex items-center gap-2 text-sm text-neutral-200">
                <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                  <Check size={10} className="text-white" strokeWidth={3} />
                </span>
                {loc}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}
