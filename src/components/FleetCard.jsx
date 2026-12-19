import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Briefcase, Users } from "lucide-react";

// Matches the native aspect ratio of the fleet photos (see FleetCarousel),
// so object-cover shows the full vehicle edge-to-edge with no cropping.
export default function FleetCard({ vehicle }) {
  const [hovered, setHovered] = useState(false);

  function handleTouchStart() {
    setHovered(true);
  }
  function handleTouchEnd() {
    setTimeout(() => setHovered(false), 1000);
  }

  return (
    <Link
      to="/reservation"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="group block"
    >
      <motion.div
        animate={{
          y: hovered ? -8 : 0,
          boxShadow: hovered
            ? "0 20px 40px -12px rgba(0,0,0,0.18), 0 0 0 1px rgba(200,48,44,0.3)"
            : "0 0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="rounded-lg overflow-hidden border border-neutral-200 bg-white transition-colors duration-300 group-hover:border-brand-red/40"
      >
        <div className="aspect-[700/257] overflow-hidden relative">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Diagonal shine sweep */}
          <motion.div
            animate={{ x: hovered ? "150%" : "-150%" }}
            transition={{ duration: 0.85, ease: "easeInOut" }}
            className="absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] pointer-events-none"
          />
        </div>
        <div className="p-4 border-t border-neutral-200">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-ink">{vehicle.name}</h3>
              {vehicle.category && (
                <p className="text-xs text-neutral-500 mt-0.5">{vehicle.category}</p>
              )}
            </div>
            <span className="shrink-0 text-xs font-semibold text-white bg-brand-red group-hover:bg-brand-red-dark px-3 py-2 rounded-md transition-colors">
              Book Now
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-neutral-600">
            <span className="flex items-center gap-1.5">
              <Users size={14} className="shrink-0 text-brand-red" />
              Up to {vehicle.passengerCapacity} passengers
            </span>
            <span className="flex items-center gap-1.5">
              <Briefcase size={14} className="shrink-0 text-brand-red" />
              {vehicle.luggageCapacity}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
