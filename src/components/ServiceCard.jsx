import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Subtle per-service travel motion for the icon badge while the card is hovered.
const iconHoverMotion = {
  "airport-transfers": { x: [0, 12, 0], y: [0, -6, 0] },
  "local-town-rides": { x: [0, 8, 0] },
  "train-station-transfers": { x: [0, 10, 0] },
};

export default function ServiceCard({ service, compact = false, showLink = true, description }) {
  const Icon = service.icon;
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const travel = iconHoverMotion[service.id];

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -7, y: px * 7 });
  }

  // Touch devices have no hover/mousemove, so a tap previews the same
  // animation for a moment instead (no 3D tilt, since there's no cursor).
  function handleTouchStart() {
    setHovered(true);
  }
  function handleTouchEnd() {
    setTimeout(() => {
      setHovered(false);
      setTilt({ x: 0, y: 0 });
    }, 1200);
  }

  return (
    <motion.div
      id={service.id}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ x: 0, y: 0 });
      }}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        y: hovered ? -14 : 0,
        scale: hovered ? 1.06 : 1,
        zIndex: hovered ? 20 : 1,
        boxShadow: hovered
          ? "0 24px 48px -12px rgba(0,0,0,0.55), 0 0 0 1px rgba(200,48,44,0.35), 0 0 32px -4px rgba(200,48,44,0.3)"
          : "0 0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{ transformPerspective: 800 }}
      className="relative h-full group rounded-lg overflow-hidden border border-hairline hover:border-brand-red/60 bg-ink scroll-mt-24 flex flex-col"
    >
      <div className={`relative shrink-0 ${compact ? "h-36" : "h-44"} overflow-hidden`}>
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />

        {/* Diagonal shine sweep across the image on hover */}
        <motion.div
          animate={{ x: hovered ? "150%" : "-150%" }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] pointer-events-none"
        />

        <motion.div
          animate={hovered && travel ? travel : { x: 0, y: 0 }}
          transition={
            hovered && travel
              ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
          className="absolute top-3 left-3 w-9 h-9 rounded-md bg-brand-red flex items-center justify-center"
        >
          <Icon size={18} className="text-white" />
        </motion.div>
      </div>
      <div className="relative p-4 pl-5 flex-1 flex flex-col">
        {/* Route line that "draws" down to the Learn More pin on hover */}
        <motion.span
          initial={false}
          animate={{ scaleY: hovered ? 1 : 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{ originY: 0 }}
          className="absolute left-1.5 top-1 bottom-9 w-[2px] bg-brand-red/40"
        />
        <h3 className="text-white font-semibold text-base mb-1">{service.title}</h3>
        <p className="text-neutral-400 text-sm leading-snug mb-3 flex-1">
          {description ?? service.description}
        </p>
        {showLink && (
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-brand-red text-sm font-medium hover:gap-2 transition-all"
          >
            <motion.span
              initial={false}
              animate={{ scale: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
              transition={{ delay: hovered ? 0.35 : 0, duration: 0.2, ease: "backOut" }}
              className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0"
            />
            Learn More <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </motion.div>
  );
}
