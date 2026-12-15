import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalShowcase({ images }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const distance = () =>
        Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 32);

      gsap.to(trackRef.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    return () => context.revert();
  }, [images]);

  return (
    <section ref={containerRef} className="relative bg-ink" style={{ height: "280vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 mb-6 w-full">
          <div className="flex items-center gap-2 mb-2">
            <span className="h-[2px] w-6 bg-brand-red" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
              Scroll to Explore
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Every Journey, A Closer Look</h2>
        </div>

        <div ref={trackRef} className="flex gap-6 pl-4 lg:pl-8 w-max will-change-transform">
          {images.map((img) => (
            <div
              key={img.src}
              data-showcase-card
              className="relative w-[72vw] sm:w-[42vw] lg:w-[26vw] shrink-0 aspect-[4/3] rounded-lg overflow-hidden border border-hairline"
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-sm font-medium [text-shadow:_0_1px_6px_rgb(0_0_0_/_80%)]">
                {img.alt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
