import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CircularScrollReveal() {
  const sectionRef = useRef(null);
  const revealRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !revealRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        revealRef.current,
        { clipPath: "circle(8% at 50% 50%)" },
        {
          clipPath: "circle(150% at 50% 50%)",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        },
      );
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Princeton Car Services signature experience"
      className="circular-scroll-reveal relative h-[200vh] bg-ink"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-ink">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-neutral-500">
            A better way to travel
          </span>
        </div>

        <div
          ref={revealRef}
          className="absolute inset-0 overflow-hidden will-change-[clip-path]"
          style={{ clipPath: "circle(8% at 50% 50%)" }}
        >
          <img
            src="/assets/hero/reservation-hero.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/10" />
          <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
                Princeton Car Services
              </p>
              <h2 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                Arrive in comfort.
                <span className="block text-neutral-300">Travel with confidence.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base text-neutral-200 sm:text-lg">
                Thoughtful local, airport, and train station transportation,
                tailored around your journey.
              </p>
              <Link
                to="/reservation"
                className="mt-8 inline-flex items-center rounded-md bg-brand-red px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark"
              >
                Book Your Ride <span aria-hidden="true" className="ml-2">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
