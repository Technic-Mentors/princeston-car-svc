import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Briefcase,
  Users,
  Star,
  UsersRound,
  Car,
  MapPin,
  Check,
  Minus,
} from "lucide-react";
import Hero from "../components/Hero";
import BookingSearch from "../components/BookingSearch";
import ServiceCard from "../components/ServiceCard";
import SectionHeading from "../components/SectionHeading";
import FleetCarousel from "../components/FleetCarousel";
import MarqueeStrip from "../components/MarqueeStrip";
import FAQAccordion from "../components/FAQAccordion";
import OdometerText from "../components/OdometerText";
import RatingGauge from "../components/RatingGauge";
import Reveal from "../components/Reveal";
import CircularScrollReveal from "../components/CircularScrollReveal";
import BookCta from "../components/BookCta";
import usePageMeta from "../hooks/usePageMeta";
import { useSpotlight } from "../hooks/useSpotlight";
import { services } from "../data/services";
import { fleet } from "../data/fleet";
import { testimonials } from "../data/company";
import { allPickupLocations } from "../data/locations";
import { faqItems } from "../data/faq";

const popularRoutes = [
  { pickup: "Princeton, NJ", dropoff: "Newark" },
  { pickup: "Princeton, NJ", dropoff: "JFK New York" },
  { pickup: "Princeton, NJ", dropoff: "Philadelphia" },
  { pickup: "Princeton, NJ", dropoff: "Princeton Junction" },
];

const howItWorks = [
  { title: "Book Your Ride" },
  { title: "We Confirm" },
  { title: "Enjoy the Ride" },
];

const comparisonRows = [
  { label: "Pricing", us: "Transparent, fixed rates", them: "Surge pricing, can spike anytime" },
  { label: "Driver", us: "Professional, vetted chauffeur", them: "Varies ride to ride" },
  { label: "Airport Pickup", us: "Flight-tracked, no guesswork", them: "You track and coordinate yourself" },
  { label: "Availability", us: "24/7 dedicated service", them: "Subject to driver availability" },
  { label: "Vehicle", us: "Insured, bonded, inspected fleet", them: "Personal vehicle, condition varies" },
];

const trustTimeline = [
  { year: "1996", label: "Founded in Princeton, serving local families and travelers." },
  { year: "Since", label: "Expanded to airport and train station transfers across Mercer County." },
  { year: "Today", label: "28+ years and 10,000+ rides later, still family-owned and locally trusted." },
  { year: "Ahead", label: "Serving Princeton's next generation of travelers." },
];

const galleryTeaser = [
  { src: "/assets/fleet/mkt.jpg", alt: "MKT luxury crossover" },
  { src: "/assets/services/train-station.jpg", alt: "Train station transfer" },
  { src: "/assets/about/chauffeur-vehicle.jpg", alt: "Chauffeur-driven vehicle" },
  { src: "/assets/locations/princeton-cityscape.jpg", alt: "Princeton cityscape" },
];

const occasions = [
  { icon: Briefcase, title: "Business Travel" },
  { icon: Users, title: "Family Transportation" },
  { icon: Star, title: "Special Events" },
  { icon: UsersRound, title: "Group Transportation" },
];

// "Meet the Fleet" finder — simple, honest matching by passenger count only
// (no invented capacity specs), used purely as an engaging self-selection aid.
const fleetMatch = {
  sedan: (p) => p === 1,
  toyota: (p) => p === 2,
  "escape-hybrid": (p) => p >= 3 && p <= 4,
  mkt: (p) => p >= 5 && p <= 6,
  suburban: (p) => p >= 7 && p <= 9,
  "club-wagon": (p) => p >= 10,
};

export default function Home() {
  usePageMeta(
    "Princeton Car Services | Premium Local, Airport & Train Transportation",
    "Reliable local, airport, and train station transportation in Princeton, NJ and Mercer County since 1996.",
  );

  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [testimonialPaused, setTestimonialPaused] = useState(false);
  const testimonial = testimonials[testimonialIndex];
  const navigate = useNavigate();

  const aboutYearRef = useRef(null);
  const aboutYearInView = useInView(aboutYearRef, { once: true, margin: "-80px" });

  // "Your Trip, Your Way" mini route preview
  const [tripPickup, setTripPickup] = useState("");
  const [tripDropoff, setTripDropoff] = useState("");
  const routeReady = Boolean(tripPickup && tripDropoff);

  // "Meet the Fleet" finder
  const [finderPassengers, setFinderPassengers] = useState(2);
  const matchedVehicle = fleet.find((v) => fleetMatch[v.id]?.(finderPassengers)) || fleet[0];

  const fleetSpotlight = useSpotlight();
  const aboutSpotlight = useSpotlight();
  const trustSpotlight = useSpotlight();

  function prevTestimonial() {
    setTestimonialIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }
  function nextTestimonial() {
    setTestimonialIndex((i) => (i + 1) % testimonials.length);
  }

  useEffect(() => {
    if (testimonialPaused) return;
    const timer = setInterval(nextTestimonial, 3800);
    return () => clearInterval(timer);
  }, [testimonialPaused]);

  // How It Works — the numbered badges and connecting arrows progressively
  // highlight in brand red as the user scrolls through the card, instead of
  // just appearing on mount.
  const stepsRef = useRef(null);
  const { scrollYProgress: stepsProgress } = useScroll({
    target: stepsRef,
    offset: ["start 85%", "end 40%"],
  });
  const arrowColors = [
    useTransform(stepsProgress, [0.2, 0.5], ["#525252", "#C8302C"]),
    useTransform(stepsProgress, [0.55, 0.85], ["#525252", "#C8302C"]),
  ];
  const stepColors = [
    null, // step 1 is always active
    useTransform(stepsProgress, [0.35, 0.55], ["#525252", "#C8302C"]),
    useTransform(stepsProgress, [0.75, 0.95], ["#525252", "#C8302C"]),
  ];
  // A small car icon travels along the road as the user scrolls.
  const carLeft = useTransform(stepsProgress, [0, 1], ["6%", "94%"]);

  return (
    <>
      <Hero />
      <BookingSearch />
      <MarqueeStrip />
      <CircularScrollReveal />

      {/* Transportation Services */}
      <section className="bg-white pt-14 pb-10 sm:pt-16 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Services"
              title="Comprehensive Transportation Solutions"
              align="left"
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 0.08} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="bg-neutral-50 py-10 sm:py-12 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Quick Book" title="Popular Routes" align="left" />
          </Reveal>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {popularRoutes.map((route, i) => (
              <Reveal key={route.dropoff} delay={i * 0.06} className="h-full">
                <Link
                  to={`/reservation?pickup=${encodeURIComponent(route.pickup)}&dropoff=${encodeURIComponent(route.dropoff)}`}
                  className="group h-full flex items-center justify-between gap-2 bg-white border border-neutral-200 rounded-lg px-4 py-3.5 hover:border-brand-red/40 hover:shadow-md transition-all"
                >
                  <span className="flex items-center gap-1.5 text-sm text-neutral-700">
                    <MapPin size={14} className="text-brand-red shrink-0" />
                    {route.pickup} <ArrowRight size={12} className="text-neutral-400 shrink-0" /> {route.dropoff}
                  </span>
                  <ArrowRight
                    size={14}
                    className="text-brand-red shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Preview */}
      <section
        {...fleetSpotlight.handlers}
        className="relative bg-ink pt-14 sm:pt-16 pb-10 sm:pb-12 overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/fleet/suburban.jpg"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink to-ink" />
        </div>
        <div className="noise-overlay" />
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={fleetSpotlight.style}
        />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
            <Reveal>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[2px] w-6 bg-brand-red" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
                  Our Fleet
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                <span className="text-white">Premium Vehicles</span>{" "}
                <span className="text-neutral-400">for Every Need</span>
              </h2>
              <p className="mt-2 text-neutral-400 text-sm sm:text-base">
                Travel in style and comfort with our well-maintained fleet.
              </p>
            </Reveal>
            <Link
              to="/fleet"
              className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-all hover:scale-[1.03] active:scale-95 shrink-0"
            >
              View Full Fleet <ArrowRight size={15} />
            </Link>
          </div>

          <FleetCarousel vehicles={fleet} />
        </div>
      </section>

      {/* Gallery + Transportation for Every Occasion */}
      <section className="bg-ink py-12 sm:py-14 border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Gallery */}
          <Reveal className="h-full">
            <div className="h-full flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[2px] w-6 bg-brand-red" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
                  Gallery
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                See Our Fleet in Action
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base mb-5">
                Explore our premium vehicles in real travel scenarios.
              </p>
              <div className="grid grid-cols-4 gap-2 mb-6 rounded-lg overflow-hidden flex-1">
                {galleryTeaser.map((img, i) => (
                  <motion.div
                    key={img.src}
                    initial={{ opacity: 0, filter: "blur(10px)", rotateX: -25, y: 20 }}
                    whileInView={{ opacity: 1, filter: "blur(0px)", rotateX: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                    style={{ transformPerspective: 600, transformOrigin: "bottom" }}
                  >
                    <Link
                      to="/gallery"
                      className="group relative block aspect-[3/4] overflow-hidden"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="absolute bottom-1.5 left-1.5 right-1.5 text-white text-[10px] font-medium leading-tight opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                        {img.alt}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-all hover:scale-[1.03] active:scale-95 self-start"
              >
                View Full Gallery <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          {/* Transportation for Every Occasion */}
          <Reveal delay={0.1} className="h-full">
            <div className="relative rounded-lg overflow-hidden border border-hairline h-full min-h-[340px]">
              <div className="absolute inset-0">
                <img
                  src="/assets/hero/reservation-hero.jpg"
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/90 from-5% via-ink/60 via-40% to-transparent to-75%" />
              </div>
              <div className="relative p-6 sm:p-8 flex flex-col h-full">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-[2px] w-6 bg-brand-red" />
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red [text-shadow:_0_1px_8px_rgb(0_0_0_/_80%)]">
                    Transportation for Every Occasion
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 [text-shadow:_0_2px_14px_rgb(0_0_0_/_85%)]">
                  More Than Just a Ride
                </h2>
                <p className="text-neutral-200 text-sm sm:text-base mb-6 max-w-sm [text-shadow:_0_1px_10px_rgb(0_0_0_/_85%)]">
                  From business trips to special events, we've got you covered.
                </p>
                <div className="mt-auto grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {occasions.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="group flex flex-col items-center text-center gap-2 bg-ink/60 border border-hairline hover:border-brand-red/50 rounded-lg p-3 transition-colors"
                      >
                        <motion.span
                          whileHover={{ scale: 1.15, y: -2 }}
                          whileTap={{ scale: 1.15, y: -2 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Icon size={20} className="text-brand-red" />
                        </motion.span>
                        <span className="text-white text-xs font-medium leading-tight">
                          {item.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Your Trip, Your Way + Meet the Fleet */}
      <section className="bg-white py-12 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Your Trip, Your Way */}
          <Reveal className="h-full">
            <div className="h-full flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[2px] w-6 bg-brand-red" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
                  Plan Your Trip
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">Your Trip, Your Way</h2>
              <p className="text-neutral-600 text-sm sm:text-base mb-5">
                Pick your pickup and drop-off to preview your route.
              </p>

              <div className="mt-auto bg-charcoal border border-hairline rounded-lg p-6 flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-5 bg-ink border border-hairline rounded-md px-3 py-2">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span
                      className={`absolute inline-flex h-full w-full rounded-full ${
                        routeReady ? "bg-green-500" : "bg-brand-red"
                      } opacity-75 animate-ping`}
                    />
                    <span
                      className={`relative inline-flex rounded-full h-2 w-2 ${
                        routeReady ? "bg-green-500" : "bg-brand-red"
                      }`}
                    />
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={routeReady ? "ready" : "waiting"}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="text-xs font-mono text-neutral-300 tracking-wide"
                    >
                      {routeReady ? "Route calculated ✓" : "Select pickup & drop-off…"}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-wide text-neutral-400">
                      Pickup Location
                    </span>
                    <select
                      value={tripPickup}
                      onChange={(e) => setTripPickup(e.target.value)}
                      className="bg-ink border border-hairline rounded-md px-3 py-2.5 text-sm text-white outline-none focus:border-brand-red [color-scheme:dark]"
                    >
                      <option value="">Select</option>
                      {allPickupLocations.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-wide text-neutral-400">
                      Drop-off Location
                    </span>
                    <select
                      value={tripDropoff}
                      onChange={(e) => setTripDropoff(e.target.value)}
                      className="bg-ink border border-hairline rounded-md px-3 py-2.5 text-sm text-white outline-none focus:border-brand-red [color-scheme:dark]"
                    >
                      <option value="">Select</option>
                      {allPickupLocations.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="relative h-16 mb-7">
                  <svg
                    viewBox="0 0 300 60"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full"
                  >
                    <path
                      d="M10,45 Q150,5 290,45"
                      fill="none"
                      stroke="#525252"
                      strokeWidth="2"
                      strokeDasharray="4 5"
                    />
                    <motion.path
                      d="M10,45 Q150,5 290,45"
                      fill="none"
                      stroke="#C8302C"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={false}
                      animate={{ pathLength: routeReady ? 1 : 0 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </svg>
                  <MapPin
                    size={18}
                    className="absolute left-0 top-[75%] -translate-y-1/2 -translate-x-1 z-10 text-brand-red fill-ink"
                  />
                  <MapPin
                    size={18}
                    className="absolute right-0 top-[75%] -translate-y-1/2 translate-x-1 z-10 text-brand-red fill-ink"
                  />
                  <motion.span
                    initial={false}
                    animate={
                      routeReady
                        ? { left: ["3%", "50%", "97%"], top: ["75%", "8%", "75%"] }
                        : { left: "3%", top: "75%" }
                    }
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="absolute -translate-y-1/2 -translate-x-1/2 z-10 text-brand-red"
                  >
                    <Car size={18} fill="currentColor" />
                  </motion.span>
                </div>

                <button
                  onClick={() =>
                    navigate(
                      `/reservation?pickup=${encodeURIComponent(tripPickup)}&dropoff=${encodeURIComponent(tripDropoff)}`
                    )
                  }
                  disabled={!routeReady}
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-brand-red hover:bg-brand-red-dark disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold py-3 rounded-md transition-all hover:enabled:scale-[1.01]"
                >
                  Get a Quote <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Meet the Fleet */}
          <Reveal delay={0.1} className="h-full">
            <div className="h-full flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[2px] w-6 bg-brand-red" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
                  Find Your Ride
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">Meet the Fleet</h2>
              <p className="text-neutral-600 text-sm sm:text-base mb-5">
                Tell us how many are riding, and we'll point you to the right vehicle.
              </p>

              <div className="mt-auto bg-charcoal border border-hairline rounded-lg p-6 flex-1 flex flex-col items-center justify-center">
                <div className="w-full max-w-xs text-center mb-6">
                  <span className="text-xs uppercase tracking-wide text-neutral-400">
                    Number of Passengers
                  </span>
                  <input
                    type="range"
                    min="1"
                    max="14"
                    value={finderPassengers}
                    onChange={(e) => setFinderPassengers(Number(e.target.value))}
                    className="w-full mt-2 accent-brand-red"
                  />
                  <span className="block text-white text-3xl font-bold mt-1">
                    {finderPassengers}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={matchedVehicle.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="w-full max-w-xs rounded-lg overflow-hidden border-2 border-brand-red bg-charcoal-light"
                  >
                    <div className="aspect-[700/257] overflow-hidden">
                      <img
                        src={matchedVehicle.image}
                        alt={matchedVehicle.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-brand-red text-[11px] font-semibold uppercase tracking-wide mb-1">
                        Recommended Match
                      </p>
                      <h3 className="text-white font-bold text-lg">{matchedVehicle.name}</h3>
                      <p className="text-neutral-400 text-sm mb-3">{matchedVehicle.category}</p>
                      <Link
                        to="/reservation"
                        className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-all hover:scale-[1.03] active:scale-95"
                      >
                        Book This Vehicle <ArrowRight size={15} />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About + Your Local Princeton Connection */}
      <section
        {...aboutSpotlight.handlers}
        className="relative bg-ink border-t border-hairline py-12 sm:py-14 overflow-hidden"
      >
        <div className="noise-overlay" />
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={aboutSpotlight.style}
        />
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 items-stretch">
          {/* About */}
          <Reveal className="h-full">
            <div className="relative rounded-lg overflow-hidden border border-hairline h-full min-h-[300px]">
              <div className="absolute inset-0">
                <img
                  src="/assets/services/local-rides.jpg"
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/90 from-5% via-ink/55 via-35% to-transparent to-65%" />
              </div>
              <div className="relative p-6 sm:p-8 flex flex-col justify-center h-full">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-[2px] w-6 bg-brand-red" />
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red [text-shadow:_0_1px_8px_rgb(0_0_0_/_80%)]">
                    About Princeton Car Services
                  </span>
                </div>
                <h2
                  ref={aboutYearRef}
                  className="text-2xl sm:text-3xl font-bold text-white mb-2 [text-shadow:_0_2px_14px_rgb(0_0_0_/_85%)]"
                >
                  Serving Princeton Since{" "}
                  <OdometerText
                    text="1996"
                    start={aboutYearInView}
                    className="text-brand-red"
                  />
                </h2>
                <p className="text-neutral-200 text-sm sm:text-base mb-5 max-w-sm [text-shadow:_0_1px_10px_rgb(0_0_0_/_85%)]">
                  We provide professional, reliable, and courteous transportation services
                  for all Mercer County towns and surrounding areas.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-all hover:scale-[1.03] active:scale-95 self-start"
                >
                  Learn More About Us <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Your Local Princeton Connection */}
          <Reveal delay={0.1} className="h-full">
            <div className="rounded-lg overflow-hidden border border-hairline bg-charcoal-light h-full min-h-[300px] flex flex-col p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[2px] w-6 bg-brand-red" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
                  Your Local Princeton Connection
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Proudly Connected to Princeton
              </h2>
              <p className="text-neutral-400 text-sm mb-5">
                From historic streets to destinations across Mercer County.
              </p>
              <Link
                to="/reservation"
                className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-all hover:scale-[1.03] active:scale-95 self-start"
              >
                Explore Service Area <ArrowRight size={15} />
              </Link>

              <div className="relative mt-6 flex-1 min-h-[180px] rounded-lg overflow-hidden border border-hairline">
                <iframe
                  title="Princeton, NJ service area map"
                  src="https://www.google.com/maps?q=Princeton,+NJ&output=embed"
                  className="w-full h-full min-h-[180px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline of Trust */}
      <section className="bg-white py-12 sm:py-14 border-t border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Story"
              title="Timeline of Trust"
              description="Nearly three decades of reliable transportation, one ride at a time."
              align="center"
            />
          </Reveal>
          <div className="mt-10 relative grid grid-cols-1 sm:grid-cols-4 gap-10 sm:gap-6">
            <div className="hidden sm:block absolute top-5 left-[12.5%] right-[12.5%] h-0 border-t-2 border-dashed border-neutral-300" />
            {trustTimeline.map((item, i) => {
              const isLast = i === trustTimeline.length - 1;
              return (
                <Reveal key={item.year} delay={i * 0.12}>
                  <div className="relative flex flex-col items-center text-center gap-2">
                    <span className="relative z-10 w-10 h-10 rounded-full bg-white border-2 border-brand-red text-brand-red font-bold text-xs flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-brand-red text-sm font-bold uppercase tracking-wide">
                      {item.year}
                    </span>
                    <p className="text-neutral-600 text-sm max-w-[220px]">{item.label}</p>

                    {/* Mobile-only connector — animates in as it scrolls into view */}
                    {!isLast && (
                      <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.12 + 0.2, ease: "easeOut" }}
                        style={{ originY: 0 }}
                        className="sm:hidden absolute left-1/2 -translate-x-1/2 top-full h-10 w-0.5 bg-brand-red/40 z-0"
                      />
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Book Direct */}
      <section className="bg-neutral-50 py-12 sm:py-14 border-t border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Why Book Direct"
              title="Princeton Car Services vs. Rideshare Apps"
              align="center"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 overflow-hidden rounded-lg border border-neutral-200 bg-white">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="bg-neutral-100 text-left">
                    <th className="px-2.5 sm:px-4 py-3 font-semibold text-ink">What Matters</th>
                    <th className="px-2.5 sm:px-4 py-3 font-semibold text-brand-red">
                      <span className="sm:hidden">Us</span>
                      <span className="hidden sm:inline">Princeton Car Services</span>
                    </th>
                    <th className="px-2.5 sm:px-4 py-3 font-semibold text-neutral-500">
                      <span className="sm:hidden">Them</span>
                      <span className="hidden sm:inline">Rideshare Apps</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr
                      key={row.label}
                      className={`border-t border-neutral-200 ${i % 2 === 1 ? "bg-neutral-50/60" : ""}`}
                    >
                      <td className="px-2.5 sm:px-4 py-3 font-medium text-neutral-700 align-top">
                        {row.label}
                      </td>
                      <td className="px-2.5 sm:px-4 py-3 text-ink bg-brand-red/5 align-top">
                        <span className="flex items-start gap-1.5">
                          <Check size={13} className="text-brand-red shrink-0 mt-0.5" strokeWidth={3} />
                          <span>{row.us}</span>
                        </span>
                      </td>
                      <td className="px-2.5 sm:px-4 py-3 text-neutral-500 align-top">
                        <span className="flex items-start gap-1.5">
                          <Minus size={13} className="text-neutral-300 shrink-0 mt-0.5" strokeWidth={3} />
                          <span>{row.them}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trusted by Our Customers + How It Works + FAQ */}
      <section
        {...trustSpotlight.handlers}
        className="relative bg-charcoal py-12 sm:py-14 border-t border-hairline overflow-hidden"
      >
        <div className="noise-overlay" />
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={trustSpotlight.style}
        />
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-[0.9fr_1.3fr_0.9fr] gap-6 items-stretch">
          {/* Testimonials — styled like a boarding pass / ticket stub */}
          <Reveal className="h-full">
            <div
              onMouseEnter={() => setTestimonialPaused(true)}
              onMouseLeave={() => setTestimonialPaused(false)}
              className="relative rounded-lg overflow-hidden border border-hairline h-full min-h-[260px]"
            >
              <div className="absolute inset-0">
                <img
                  src="/assets/about/chauffeur-vehicle.jpg"
                  alt=""
                  className="w-full h-full object-cover opacity-25"
                />
                <div className="absolute inset-0 bg-ink/80" />
              </div>
              {/* Ticket-stub notches */}
              <span className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-charcoal z-10" />
              <span className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-charcoal z-10" />
              <div className="relative p-5 sm:p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-3 pb-3 border-b border-dashed border-white/20">
                  <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-brand-red">
                    Passenger Review
                  </span>
                  <RatingGauge rating={4.9} size={44} />
                </div>

                <div className="flex-1 flex items-center gap-2">
                  <button
                    onClick={prevTestimonial}
                    aria-label="Previous testimonial"
                    className="shrink-0 w-7 h-7 rounded-full border border-hairline text-neutral-300 hover:text-white hover:border-brand-red flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <div className="flex-1 min-h-[80px] overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={testimonialIndex}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <p className="text-neutral-200 text-xs leading-relaxed">
                          "{testimonial.quote}"
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <button
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="shrink-0 w-7 h-7 rounded-full border border-hairline text-neutral-300 hover:text-white hover:border-brand-red flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>

                <div className="flex items-center justify-center gap-1.5 my-3">
                  {testimonials.map((t, i) => (
                    <button
                      key={t.author}
                      onClick={() => setTestimonialIndex(i)}
                      aria-label={`Show testimonial ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === testimonialIndex ? "w-5 bg-brand-red" : "w-1.5 bg-neutral-600"
                      }`}
                    />
                  ))}
                </div>

                <div className="pt-3 border-t border-dashed border-white/20 flex items-center justify-between">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={testimonialIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-white text-xs font-semibold"
                    >
                      {testimonial.author}
                    </motion.p>
                  </AnimatePresence>
                  <span className="text-[9px] text-neutral-400 uppercase tracking-wide">
                    Verified Ride
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* How It Works — compact horizontal */}
          <Reveal delay={0.1} className="h-full">
            <div className="bg-ink border border-hairline rounded-lg p-5 sm:p-6 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-[2px] w-5 bg-brand-red" />
                <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-red">
                  How It Works
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-6">Booking Your Ride is Simple</h3>
              <div ref={stepsRef} className="relative flex-1 flex items-center justify-center gap-2 sm:gap-3">
                {/* Dashed road + traveling car, tied to scroll progress */}
                <div className="absolute left-[6%] right-[6%] top-5 h-0 border-t-2 border-dashed border-neutral-700 z-0" />
                <motion.div
                  style={{ left: carLeft }}
                  className="absolute top-5 -translate-y-1/2 -translate-x-1/2 z-10 text-brand-red"
                >
                  <Car size={16} fill="currentColor" />
                </motion.div>

                {howItWorks.map((step, i) => (
                  <div key={step.title} className="relative z-10 flex items-center gap-2 sm:gap-3">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <motion.span
                        style={stepColors[i] ? { backgroundColor: stepColors[i] } : undefined}
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 ${
                          stepColors[i] ? "" : "bg-brand-red"
                        }`}
                      >
                        {i + 1}
                      </motion.span>
                      <span className="text-xs sm:text-sm text-white font-medium whitespace-nowrap">
                        {step.title}
                      </span>
                    </div>
                    {i < howItWorks.length - 1 && (
                      <motion.span style={{ color: arrowColors[i] }} className="shrink-0 mb-6">
                        <ArrowRight size={16} />
                      </motion.span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* FAQ — compact */}
          <Reveal delay={0.2} className="h-full">
            <div className="bg-ink border border-hairline rounded-lg p-5 sm:p-6 h-full">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-[2px] w-5 bg-brand-red" />
                <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-red">
                  FAQs
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-4">Common Questions</h3>
              <FAQAccordion items={faqItems.slice(0, 3)} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Booking CTA */}
      <BookCta
        image="/assets/locations/princeton-cityscape.jpg"
        title="Trusted by Thousands in Princeton Area"
      />
    </>
  );
}
