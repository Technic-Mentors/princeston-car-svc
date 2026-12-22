import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroContactCard from "./HeroContactCard";

gsap.registerPlugin(ScrollTrigger);

export default function PageHero({ title, subtitle, image }) {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !imageRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.04, yPercent: 0 },
        {
          scale: 1.12,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => context.revert();
  }, [image]);

  return (
    <section ref={sectionRef} className="relative bg-ink overflow-hidden">
      <div className="absolute inset-0">
        <img ref={imageRef} src={image} alt="" className="w-full h-full object-cover object-center will-change-transform" />
        {/* Mobile: full dark wash so text stays readable across the whole width.
            sm+: darkened only behind the text column — the rest of the photo stays clear */}
        <div className="absolute inset-0 bg-ink/55 sm:bg-gradient-to-r sm:from-ink/85 sm:from-5% sm:via-ink/55 sm:via-30% sm:to-transparent sm:to-55%" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-20 sm:py-28 lg:py-32">
        <HeroContactCard delay={0.2} />

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-xl lg:max-w-md xl:max-w-2xl text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-white [text-shadow:_0_2px_16px_rgb(0_0_0_/_85%),_0_1px_3px_rgb(0_0_0_/_90%)]"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-3 text-neutral-100 text-base sm:text-lg max-w-xl lg:max-w-md xl:max-w-xl [text-shadow:_0_1px_10px_rgb(0_0_0_/_85%)]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
