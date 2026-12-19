import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Plane,
  TrainFront,
  Check,
  Users,
  Clock,
  Car,
  ShieldCheck,
  Quote,
  CalendarCheck,
  MessageSquareCheck,
} from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import HighlightCard from "../components/HighlightCard";
import FleetCard from "../components/FleetCard";
import FAQAccordion from "../components/FAQAccordion";
import BookCta from "../components/BookCta";
import { services } from "../data/services";
import { airportLocations, trainStationLocations } from "../data/locations";
import { whyChooseUs, testimonials } from "../data/company";
import { fleet } from "../data/fleet";
import { inTownRates, ratesNotice } from "../data/rates";
import { servicesFaqs } from "../data/faq";
import usePageMeta from "../hooks/usePageMeta";

const localRides = services.find((s) => s.id === "local-town-rides");

const whyChooseUsIcons = [Users, Clock, Car, ShieldCheck];

const bookingSteps = [
  {
    icon: CalendarCheck,
    title: "Book Your Ride",
    description: "Pick your service, vehicle, and pickup details online or by phone.",
  },
  {
    icon: MessageSquareCheck,
    title: "We Confirm",
    description: "Our team confirms your reservation and pricing before your trip.",
  },
  {
    icon: Car,
    title: "Enjoy the Ride",
    description: "Your driver arrives on time in a clean, insured vehicle.",
  },
];

const fleetPreview = fleet.slice(0, 3);

export default function Services() {
  usePageMeta(
    "Transportation Services | Princeton Car Services",
    "Reliable and luxurious local, airport, and train station transportation for all your travel needs in Princeton, NJ.",
  );

  return (
    <>
      <PageHero
        title="Transportation Services"
        subtitle="Reliable and luxurious transportation for all your travel needs."
        image="/assets/services/airport-transfer.jpg"
      />

      {/* Transportation Locations */}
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

      {/* Service Area */}
      <section className="bg-charcoal py-12 sm:py-16 border-t border-hairline">
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Service Area"
              title="Where We Take You From Princeton"
              align="center"
              dark
            />
          </Reveal>

          <div className="relative mt-10 flex flex-col items-center gap-8">
            <span className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-neutral-700 z-0" />

            <Reveal className="relative z-10 w-full flex flex-col items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-neutral-400">
                Airports
              </span>
              <div className="flex flex-wrap justify-center gap-2.5">
                {airportLocations.map((loc) => (
                  <span
                    key={loc}
                    className="flex items-center gap-1.5 bg-ink border border-hairline rounded-full px-3.5 py-1.5 text-xs sm:text-sm text-neutral-200"
                  >
                    <Plane size={12} className="text-brand-red" />
                    {loc}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="relative z-10 flex flex-col items-center gap-1">
              <span className="w-20 h-20 rounded-full bg-brand-red flex items-center justify-center shrink-0 ring-4 ring-brand-red/20">
                <MapPin size={30} className="text-white" />
              </span>
              <span className="mt-2 text-white font-bold">Princeton, NJ</span>
              <span className="text-xs text-neutral-400">Pickup &amp; Drop-off Hub</span>
            </Reveal>

            <Reveal delay={0.2} className="relative z-10 w-full flex flex-col items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-neutral-400">
                Train Stations
              </span>
              <div className="flex flex-wrap justify-center gap-2.5">
                {trainStationLocations.map((loc) => (
                  <span
                    key={loc}
                    className="flex items-center gap-1.5 bg-ink border border-hairline rounded-full px-3.5 py-1.5 text-xs sm:text-sm text-neutral-200"
                  >
                    <TrainFront size={12} className="text-brand-red" />
                    {loc}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Choose Your Vehicle */}
      <section className="bg-white py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Choose Your Vehicle"
              title="A Vehicle for Every Trip"
              description="Every vehicle is insured, bonded, inspected, and cleaned before each ride."
              align="center"
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fleetPreview.map((vehicle, i) => (
              <Reveal key={vehicle.id} delay={i * 0.08}>
                <FleetCard vehicle={vehicle} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-8 text-center">
              <Link
                to="/fleet"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors"
              >
                View Full Fleet <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us */}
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

      {/* How It Works */}
      <section className="bg-charcoal py-12 sm:py-16 border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="Booking Your Ride Is Simple"
              align="center"
              dark
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {bookingSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="h-full flex flex-col items-center text-center gap-3 bg-ink border border-hairline rounded-lg p-6">
                  <span className="w-11 h-11 rounded-full bg-brand-red flex items-center justify-center shrink-0">
                    <step.icon size={20} className="text-white" />
                  </span>
                  <h3 className="text-white font-semibold">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Pricing"
              title="Simple, Transparent Rates"
              description="In-town hourly rates below — out-of-town and airport pricing is on the full rates page."
              align="center"
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {inTownRates.map((rate, i) => (
              <Reveal key={rate.vehicle} delay={i * 0.08}>
                <div className="h-full flex flex-col items-center text-center gap-1 border border-neutral-200 rounded-lg p-6 hover:border-brand-red/40 hover:shadow-lg hover:shadow-black/5 transition-colors">
                  <span className="text-2xl font-bold text-ink">${rate.hourlyRate}</span>
                  <span className="text-xs text-neutral-500 uppercase tracking-wide">per hour</span>
                  <span className="mt-2 text-sm font-semibold text-neutral-700">{rate.vehicle}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-6 text-center">
              <p className="text-xs text-neutral-500">{ratesNotice}</p>
              <Link
                to="/rates"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors"
              >
                See Full Rates &amp; Pricing <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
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
                  <div className="flex items-center gap-2 border-t border-neutral-100 pt-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-red/10 text-xs font-bold text-brand-red">
                      {t.author.split(/[,\s]+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("")}
                    </span>
                    <p className="truncate text-xs font-semibold text-ink">{t.author}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services FAQ */}
      <section className="bg-white py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="Services FAQ" align="center" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <FAQAccordion items={servicesFaqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Booking CTA */}
      <BookCta
        image="/assets/services/local-rides.jpg"
        title="Ready to book your ride?"
        subtitle="Experience premium transportation with Princeton Car Services."
      />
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
