import { useRef } from "react";
import { useInView } from "framer-motion";
import { Calendar, Car, Star, Clock3, ShieldCheck, UserCheck } from "lucide-react";
import OdometerText from "./OdometerText";

const trustItems = [
  { icon: Calendar, line1: "28+ Years", line2: "Serving Princeton" },
  { icon: Car, line1: "10,000+", line2: "Rides Completed" },
  { icon: Star, line1: "4.9★", line2: "Average Rating" },
  { icon: Clock3, line1: "24/7", line2: "Customer Service" },
  { icon: ShieldCheck, line1: "Insured & Bonded", line2: "Fleet" },
  { icon: UserCheck, line1: "Professional", line2: "Chauffeurs" },
];

export default function MarqueeStrip() {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, margin: "-40px" });

  return (
    <div ref={containerRef} className="bg-ink border-y border-hairline py-4 overflow-hidden">
      <div className="flex w-max animate-marquee [animation-play-state:running] hover:[animation-play-state:paused]">
        {[...trustItems, ...trustItems].map((item, i) => {
          const Icon = item.icon;
          const isFirstSet = i < trustItems.length;
          return (
            <div
              key={i}
              className="flex items-center gap-3 px-6 border-r border-hairline last:border-r-0 whitespace-nowrap shrink-0"
            >
              <span className="w-10 h-10 rounded-lg bg-brand-red/15 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-brand-red" />
              </span>
              <span className="leading-tight">
                <span className="block text-white text-sm font-semibold">
                  {isFirstSet ? (
                    <OdometerText text={item.line1} start={inView} />
                  ) : (
                    item.line1
                  )}
                </span>
                <span className="block text-neutral-400 text-xs">{item.line2}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
