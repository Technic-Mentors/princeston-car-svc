import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Info, Search, DollarSign, Fuel, BadgeCheck, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import FAQAccordion from "../components/FAQAccordion";
import HighlightCard from "../components/HighlightCard";
import BookCta from "../components/BookCta";
import {
  inTownRates,
  outOfTownRates,
  outOfTownRateColumns,
  ratesNotice,
  vehicleTypeOptions,
} from "../data/rates";
import { allPickupLocations } from "../data/locations";
import { ratesFaqs } from "../data/faq";
import { fleet } from "../data/fleet";
import usePageMeta from "../hooks/usePageMeta";

const pricingPromises = [
  { icon: DollarSign, title: "No Hidden Fees", body: "The rate you're quoted is the rate you pay — no surprise add-ons." },
  { icon: Fuel, title: "Fuel & Tolls Included", body: "In-town hourly and out-of-town mileage rates already account for fuel and tolls." },
  { icon: BadgeCheck, title: "Fixed Airport Rates", body: "Popular airport routes are priced flat, so you know the cost before you ride." },
];

// Maps each in-town rate tier to a representative vehicle from the fleet
const rateVehicleMap = {
  Sedan: fleet.find((v) => v.id === "sedan"),
  "7 Passengers SUV": fleet.find((v) => v.id === "suburban"),
  "15 Passengers Van": fleet.find((v) => v.id === "club-wagon"),
};

export default function Rates() {
  usePageMeta(
    "Rates & Pricing | Princeton Car Services",
    "Transparent, competitive in-town hourly rates and out-of-town mileage pricing for Princeton Car Services.",
  );

  const [lookup, setLookup] = useState({ pickup: "", dropoff: "", vehicle: "" });
  const [result, setResult] = useState(null);

  function handleLookup(e) {
    e.preventDefault();
    if (!lookup.pickup || !lookup.dropoff || !lookup.vehicle) {
      setResult({ type: "error", message: "Please select a pickup location, drop-off location, and vehicle type." });
      return;
    }
    setResult({ type: "pending" });
  }

  return (
    <>
      <PageHero
        title="Rates"
        subtitle="Transparent & Competitive Pricing"
        image="/assets/hero/reservation-hero.jpg"
      />

      {/* Pricing promises */}
      <section className="bg-neutral-50 py-10 sm:py-12 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {pricingPromises.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <HighlightCard icon={item.icon} title={item.title} description={item.body} horizontal />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Rate Tables & Airport Lookup */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10">
          <div className="flex flex-col gap-10">
            <Reveal>
              <SectionHeading eyebrow="In Town" title="In-Town Hourly Rates" />
              <div className="mt-5 overflow-x-auto rounded-lg border border-neutral-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-neutral-50 text-left">
                      <th className="px-4 py-3 font-semibold text-ink">Vehicle</th>
                      <th className="px-4 py-3 font-semibold text-ink text-right">Hourly Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inTownRates.map((row) => (
                      <motion.tr
                        key={row.vehicle}
                        whileHover={{ backgroundColor: "rgba(200,48,44,0.05)" }}
                        transition={{ duration: 0.15 }}
                        className="border-t border-neutral-200"
                      >
                        <td className="px-4 py-3 text-neutral-700">{row.vehicle}</td>
                        <td className="px-4 py-3 text-right font-semibold text-brand-red">
                          ${row.hourlyRate}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionHeading eyebrow="Out of Town" title="Out-of-Town Rates (Per Mile)" />
              <div className="mt-5 overflow-hidden rounded-lg border border-neutral-200">
                <table className="w-full text-[11px] sm:text-sm">
                  <thead>
                    <tr className="bg-neutral-50 text-left">
                      <th className="px-1.5 sm:px-4 py-2.5 sm:py-3 font-semibold text-ink">Vehicle</th>
                      {outOfTownRateColumns.map((col) => (
                        <th key={col.key} className="px-1 sm:px-3 py-2.5 sm:py-3 font-semibold text-ink text-right">
                          <span className="sm:hidden">{col.shortLabel}</span>
                          <span className="hidden sm:inline whitespace-nowrap">{col.label}</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {outOfTownRates.map((row) => (
                      <motion.tr
                        key={row.vehicle}
                        whileHover={{ backgroundColor: "rgba(200,48,44,0.05)" }}
                        transition={{ duration: 0.15 }}
                        className="border-t border-neutral-200"
                      >
                        <td className="px-1.5 sm:px-4 py-2.5 sm:py-3 text-neutral-700">{row.vehicle}</td>
                        {outOfTownRateColumns.map((col) => (
                          <td
                            key={col.key}
                            className="px-1 sm:px-3 py-2.5 sm:py-3 text-right font-semibold text-brand-red whitespace-nowrap"
                          >
                            ${row[col.key].toFixed(2)}
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 flex items-center gap-2 text-xs text-neutral-500">
                <Info size={14} className="text-brand-red shrink-0" />
                {ratesNotice}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="bg-charcoal rounded-lg p-5 sm:p-6 lg:sticky lg:top-24">
              <h3 className="text-white font-semibold text-lg mb-1">Flat Airport Rates</h3>
              <p className="text-neutral-400 text-sm mb-5">
                Select your pickup, drop-off, and vehicle type to look up available flat rates.
              </p>
              <form onSubmit={handleLookup} className="flex flex-col gap-4">
                <LookupSelect
                  label="Pick Up Location"
                  value={lookup.pickup}
                  onChange={(v) => setLookup((p) => ({ ...p, pickup: v }))}
                  options={allPickupLocations}
                />
                <LookupSelect
                  label="Drop-off Location"
                  value={lookup.dropoff}
                  onChange={(v) => setLookup((p) => ({ ...p, dropoff: v }))}
                  options={allPickupLocations}
                />
                <LookupSelect
                  label="Type of Vehicle"
                  value={lookup.vehicle}
                  onChange={(v) => setLookup((p) => ({ ...p, vehicle: v }))}
                  options={vehicleTypeOptions}
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold py-3 rounded-md transition-colors"
                >
                  <Search size={16} />
                  Lookup Available Rates
                </motion.button>
              </form>

              <AnimatePresence mode="wait">
                {result?.type === "error" && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 text-sm text-brand-red-light"
                  >
                    {result.message}
                  </motion.p>
                )}
                {result?.type === "pending" && (
                  <motion.div
                    key="pending"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-4 bg-ink border border-hairline rounded-md p-4 text-sm text-neutral-300"
                  >
                    <p className="font-medium text-white mb-1">
                      {lookup.pickup} → {lookup.dropoff} ({lookup.vehicle})
                    </p>
                    <p>
                      Flat airport rates for this route have not been configured yet. Please call us
                      at 609-799-9180 for a quote, or submit a reservation request and we'll confirm
                      pricing with you directly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Which vehicle fits each rate */}
      <section className="bg-neutral-50 py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Vehicles"
              title="Which Vehicle Fits Your Rate?"
              align="center"
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {inTownRates.map((rate, i) => {
              const vehicle = rateVehicleMap[rate.vehicle];
              if (!vehicle) return null;
              return (
                <Reveal key={rate.vehicle} delay={i * 0.08}>
                  <Link to="/fleet" className="group block">
                    <div className="rounded-lg overflow-hidden border border-neutral-200 bg-white transition-colors duration-300 group-hover:border-brand-red/40">
                      <div className="aspect-[700/257] overflow-hidden">
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4 flex items-center justify-between gap-3 border-t border-neutral-200">
                        <div>
                          <h3 className="font-semibold text-ink">{rate.vehicle}</h3>
                          <p className="text-xs text-neutral-500 mt-0.5">{vehicle.name}</p>
                        </div>
                        <span className="shrink-0 text-sm font-semibold text-brand-red">
                          ${rate.hourlyRate}/hr
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Billing FAQ */}
      <section className="bg-white py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="Rates & Billing FAQ" align="center" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <FAQAccordion items={ratesFaqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Booking CTA */}
      <BookCta
        image="/assets/hero/reservation-hero.jpg"
        title="Ready to lock in your rate?"
        subtitle="Book your ride with Princeton Car Services and know the price upfront."
      />
    </>
  );
}

function LookupSelect({ label, value, onChange, options }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs uppercase tracking-wide text-neutral-400">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-ink border border-hairline rounded-md px-3 py-2.5 text-sm text-white outline-none focus:border-brand-red [color-scheme:dark]"
      >
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
