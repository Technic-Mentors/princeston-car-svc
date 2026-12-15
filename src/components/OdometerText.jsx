import { motion } from "framer-motion";

// Split-flap / odometer-style reveal: each character flips into place in
// sequence, left to right, like a mechanical counter settling on its value.
export default function OdometerText({ text, start, className = "", staggerDelay = 0.045 }) {
  return (
    <span className={`inline-flex ${className}`} style={{ perspective: 240 }}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ rotateX: -90, opacity: 0 }}
          animate={start ? { rotateX: 0, opacity: 1 } : undefined}
          transition={{ duration: 0.4, delay: i * staggerDelay, ease: "easeOut" }}
          style={{ display: "inline-block", transformOrigin: "bottom center" }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </span>
  );
}
