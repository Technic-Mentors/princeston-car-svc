import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const slides = [
  {
    src: "/assets/hero/home-hero.jpg",
    alt: "Princeton Car Services luxury SUV at an airport terminal",
  },
  {
    src: "/assets/hero/reservation-hero.jpg",
    alt: "Luxury SUV on the tarmac with a departing flight overhead",
  },
  {
    src: "/assets/services/airport-transfer.jpg",
    alt: "Airport transfer vehicle waiting at the terminal",
  },
  {
    src: "/assets/services/local-rides.jpg",
    alt: "Luxury sedan on a local Princeton street",
  },
];

const SLIDE_MS = 3200;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  function goTo(i) {
    setIndex(i);
  }

  return (
    <section
      className="relative bg-ink overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0">
        {slides.map((slide, i) => (
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            aria-hidden={i !== index}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover object-center"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </motion.div>
        ))}
      </div>

      {/* Mobile only: full dark wash so text stays readable across the whole width.
          sm+: no overlay — the photo stays clear, text relies on its own shadow. */}
      <div className="absolute inset-0 bg-ink/60 sm:bg-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[2px] w-6 bg-brand-red shrink-0" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red [text-shadow:_0_1px_8px_rgb(0_0_0_/_80%)]">
              Princeton Car Services
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-white [text-shadow:_0_2px_16px_rgb(0_0_0_/_85%),_0_1px_3px_rgb(0_0_0_/_90%)]">
            Your Journey. <span className="text-brand-red">Our Priority.</span>
          </h1>
          <p className="mt-4 text-neutral-100 text-base sm:text-lg max-w-md [text-shadow:_0_1px_10px_rgb(0_0_0_/_85%)]">
            Reliable local, airport, and train station transportation in
            Princeton, NJ.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/reservation"
              className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Book Your Ride &rarr;
            </Link>
            <Link
              to="/fleet"
              className="inline-flex items-center gap-1.5 border border-neutral-500 hover:border-white text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Explore Our Fleet
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-brand-red" : "w-1.5 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
