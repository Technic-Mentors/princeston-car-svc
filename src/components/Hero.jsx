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
  const [beam, setBeam] = useState({ x: 50, y: 50, active: false });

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

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    setBeam({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }

  return (
    <section
      className="relative bg-ink overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setPaused(false);
        setBeam((b) => ({ ...b, active: false }));
      }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{
          rotateX: beam.active ? (beam.y - 50) * -0.04 : 0,
          rotateY: beam.active ? (beam.x - 50) * 0.04 : 0,
          scale: beam.active ? 1.01 : 1,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{ transformPerspective: 1200 }}
      >
        {/* All slides stay mounted so the next image is ready for the crossfade. */}
        {slides.map((slide, i) => (
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={false}
            animate={{
              opacity: i === index ? 1 : 0,
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            aria-hidden={i !== index}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover animate-kenburns"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </motion.div>
        ))}
      </motion.div>
      <div className="absolute inset-0 pointer-events-none">
        {/* Darkened only behind the text column — the rest of the photo stays clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 from-5% via-ink/55 via-35% to-transparent to-65%" />

        {/* Headlight beam that follows the cursor */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: beam.active ? 1 : 0,
            background: `radial-gradient(260px circle at ${beam.x}% ${beam.y}%, rgba(255,247,220,0.22), rgba(200,48,44,0.12) 55%, transparent 75%)`,
          }}
        />

        {/* One-shot light-trail streak, loops every few seconds */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[68%] left-0 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-brand-red-light to-transparent blur-[1px] animate-light-trail" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <svg width="56" height="16" viewBox="0 0 56 16" fill="none" className="shrink-0">
              <motion.path
                d="M2 13 Q18 2 30 8 T54 4"
                stroke="#C8302C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="80"
                initial={{ strokeDashoffset: 80 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.1, ease: "easeOut", delay: 0.3 }}
              />
              <motion.circle
                cx="54"
                cy="4"
                r="3"
                fill="#C8302C"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3, duration: 0.3, ease: "backOut" }}
              />
            </svg>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red [text-shadow:_0_1px_8px_rgb(0_0_0_/_80%)]">
              Princeton Car Services
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-white [text-shadow:_0_2px_16px_rgb(0_0_0_/_85%),_0_1px_3px_rgb(0_0_0_/_90%)]">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="block"
            >
              Your Journey.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
              className="block text-brand-red"
            >
              Our Priority.
            </motion.span>
          </h1>
          <p className="mt-4 text-neutral-100 text-base sm:text-lg max-w-md [text-shadow:_0_1px_10px_rgb(0_0_0_/_85%)]">
            Reliable local, airport, and train station transportation in
            Princeton, NJ.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/reservation"
              className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3 rounded-md transition-all hover:scale-[1.03] active:scale-95"
            >
              Book Your Ride &rarr;
            </Link>
            <Link
              to="/fleet"
              className="inline-flex items-center gap-1.5 border border-neutral-500 hover:border-white text-white text-sm font-semibold px-6 py-3 rounded-md transition-all hover:scale-[1.03] active:scale-95"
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
