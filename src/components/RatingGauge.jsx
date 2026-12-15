import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// A small semicircular gauge that sweeps to the given rating out of 5 once
// it scrolls into view — a dashboard-style accent for the trust rating.
export default function RatingGauge({ rating = 4.9, outOf = 5, size = 72 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const radius = 28;
  const circumference = Math.PI * radius; // half circle
  const fraction = Math.min(rating / outOf, 1);

  return (
    <div ref={ref} className="relative" style={{ width: size, height: size / 1.7 }}>
      <svg viewBox="0 0 64 36" width={size} height={size / 1.78}>
        <path
          d="M4,34 A28,28 0 0 1 60,34"
          fill="none"
          stroke="#3a3a3a"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <motion.path
          d="M4,34 A28,28 0 0 1 60,34"
          fill="none"
          stroke="#C8302C"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: inView ? circumference * (1 - fraction) : circumference }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-0.5">
        <span className="text-white font-bold text-sm leading-none">{rating}</span>
        <span className="text-neutral-500 text-[8px] leading-none mt-0.5">/ {outOf}</span>
      </div>
    </div>
  );
}
