import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Briefcase, Users } from "lucide-react";

// Matches the native aspect ratio of the fleet photos themselves, so
// `object-cover` never has to crop into the vehicle (the cars already fill
// almost the entire frame edge-to-edge in the source photos).
const IMAGE_ASPECT = "aspect-[700/257]";

// Short positioning blurbs to help visitors compare vehicle types.
const fleetUseTags = {
  "club-wagon": "Great for larger groups",
  suburban: "Spacious airport & family rides",
  "toyota-highlander": "Smooth, upscale crossover comfort",
  "toyota-avalon": "Refined, comfortable sedan rides",
  sedan: "Classic executive comfort",
  toyota: "Reliable everyday rides",
};

function FleetFlipCard({ vehicle }) {
  const [flipped, setFlipped] = useState(false);
  const [reflection, setReflection] = useState({ x: 50, y: 50 });
  const tag = fleetUseTags[vehicle.id];

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    setReflection({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  // Touch devices have no hover: the first tap flips the card to preview it
  // instead of navigating immediately; a second tap (already flipped)
  // follows the link as normal.
  function handleTouchStart(e) {
    if (!flipped) {
      e.preventDefault();
      setFlipped(true);
      setTimeout(() => setFlipped(false), 4000);
    }
  }

  return (
    <Link
      to="/fleet"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      className="group block shrink-0 w-[220px] sm:w-[240px]"
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative rounded-lg"
      >
        {/* Front face */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="rounded-lg overflow-hidden border border-hairline bg-charcoal-light transition-all duration-300 group-hover:border-brand-red/50 group-hover:shadow-xl group-hover:shadow-black/40"
        >
          <div className={`${IMAGE_ASPECT} overflow-hidden relative`}>
            <img
              src={vehicle.image}
              alt={vehicle.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Glass-glint shine sweep */}
            <motion.div
              animate={{ x: flipped ? "150%" : "-150%" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-y-0 -left-1/2 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] pointer-events-none"
            />
            {/* Mouse-controlled paint reflection */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: flipped ? 1 : 0,
                background: `radial-gradient(90px circle at ${reflection.x}% ${reflection.y}%, rgba(255,255,255,0.3), transparent 70%)`,
              }}
            />
          </div>
          <div className="px-4 py-3">
            <h3 className="text-white font-semibold text-sm">{vehicle.name}</h3>
            <p className="text-neutral-400 text-xs mt-0.5">{vehicle.category}</p>
            <span className="block w-8 h-[3px] bg-brand-red rounded-full mt-2.5" />
          </div>
        </div>

        {/* Back face */}
        <div
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          className="absolute inset-0 rounded-lg border border-brand-red/40 bg-ink flex flex-col items-center justify-center text-center p-3"
        >
          <h3 className="text-white font-semibold text-sm mb-1">{vehicle.name}</h3>
          {tag && <p className="text-neutral-300 text-xs">{tag}</p>}
          <div className="mt-2 space-y-1 text-[10px] text-neutral-200">
            <p className="flex items-center justify-center gap-1">
              <Users size={12} className="text-brand-red" />
              Up to {vehicle.passengerCapacity} passengers
            </p>
            <p className="flex items-center justify-center gap-1">
              <Briefcase size={12} className="text-brand-red" />
              {vehicle.luggageCapacity}
            </p>
          </div>
          <span className="mt-3 text-brand-red text-xs font-semibold">View in Fleet &rarr;</span>
        </div>
      </motion.div>
    </Link>
  );
}

export default function FleetCarousel({ vehicles }) {
  return (
    <div className="overflow-hidden">
      <div className="flex gap-5 w-max animate-fleet-marquee hover:[animation-play-state:paused]">
        {[...vehicles, ...vehicles].map((vehicle, i) => (
          <FleetFlipCard key={`${vehicle.id}-${i}`} vehicle={vehicle} />
        ))}
      </div>
    </div>
  );
}
