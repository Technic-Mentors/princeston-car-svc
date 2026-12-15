import { motion } from "framer-motion";

const cardVariants = {
  rest: { y: 0, backgroundColor: "#fafafa", borderColor: "#e5e5e5" },
  hover: { y: -6, backgroundColor: "#C8302C", borderColor: "#C8302C" },
};

const iconVariants = {
  rest: { backgroundColor: "rgba(200,48,44,0.1)", color: "#C8302C" },
  hover: { backgroundColor: "#ffffff", color: "#C8302C" },
};

const textVariants = {
  rest: { color: "#0a0a0a" },
  hover: { color: "#ffffff" },
};

const bodyVariants = {
  rest: { color: "#525252" },
  hover: { color: "rgba(255,255,255,0.9)" },
};

// A reusable icon + title + description card used across the "why choose us" /
// "pricing promises" style sections: on hover the whole card fills solid red
// and the icon badge inverts to white with a red icon for contrast.
export default function HighlightCard({ icon: Icon, title, description, horizontal = false }) {
  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={cardVariants}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`h-full border rounded-lg p-5 hover:shadow-lg hover:shadow-black/10 ${
        horizontal ? "flex items-start gap-3.5" : "flex flex-col items-start gap-3"
      }`}
    >
      <motion.div
        variants={iconVariants}
        transition={{ duration: 0.25 }}
        className={`rounded-full flex items-center justify-center shrink-0 ${
          horizontal ? "w-10 h-10" : "w-11 h-11"
        }`}
      >
        <Icon size={horizontal ? 18 : 20} />
      </motion.div>
      <div>
        <motion.h3
          variants={textVariants}
          transition={{ duration: 0.25 }}
          className={`font-semibold text-sm ${horizontal ? "mb-0.5" : ""}`}
        >
          {title}
        </motion.h3>
        <motion.p
          variants={bodyVariants}
          transition={{ duration: 0.25 }}
          className="text-xs leading-snug"
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  );
}
