import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, Plane, Baby, Building2 } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import FAQAccordion from "../components/FAQAccordion";
import BookCta from "../components/BookCta";
import { aboutHighlights } from "../data/company";
import { aboutFaqs } from "../data/faq";
import usePageMeta from "../hooks/usePageMeta";

const journeySteps = [
  {
    title: "You Request a Ride",
    body: "Book online in minutes — choose your pickup, destination, and vehicle.",
    image: "/assets/hero/reservation-hero.jpg",
  },
  {
    title: "We Confirm & Dispatch",
    body: "Our team confirms your reservation and assigns a professional chauffeur.",
    image: "/assets/about/chauffeur-vehicle.jpg",
  },
  {
    title: "You're Picked Up",
    body: "Your driver arrives on time, tracking your flight if you're coming from the airport.",
    image: "/assets/services/airport-transfer.jpg",
  },
  {
    title: "You Arrive Relaxed",
    body: "Sit back in comfort while we handle the road — safely, on time, every time.",
    image: "/assets/services/local-rides.jpg",
  },
];

const featureCards = [
  {
    icon: Plane,
    title: "Flight Tracking",
    body: "We track incoming flights so your airport pickup is timed to your actual arrival, not the schedule.",
  },
  {
    icon: Baby,
    title: "Child Seat Arrangements",
    body: "Traveling with little ones? Let us know and we'll arrange the right child seat for your ride.",
  },
  {
    icon: Building2,
    title: "Corporate Accounts",
    body: "Set up a corporate account for recurring local and long-distance trips, billed on your terms.",
  },
];

export default function About() {
  usePageMeta(
    "About Us | Princeton Car Services",
    "Princeton Car Services has been serving the Princeton area since 1996, providing reliable and professional transportation for local residents, business travelers, and visitors.",
  );

  const journeyRef = useRef(null);
  const { scrollYProgress: journeyProgress } = useScroll({
    target: journeyRef,
    offset: ["start 80%", "end 45%"],
  });
  const badgeColors = [
    null, // first step is always active
    useTransform(journeyProgress, [0.15, 0.4], ["#a3a3a3", "#C8302C"]),
    useTransform(journeyProgress, [0.45, 0.7], ["#a3a3a3", "#C8302C"]),
    useTransform(journeyProgress, [0.75, 0.95], ["#a3a3a3", "#C8302C"]),
  ];

  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Serving Princeton Since 1996"
        image="/assets/hero/reservation-hero.jpg"
      />

      {/* About Hero */}
      <section className="relative bg-ink pt-10 sm:pt-12 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 items-center">
          <Reveal>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[2px] w-6 bg-brand-red" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
                Our Story
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
              A Local Transportation Partner Since <span className="text-brand-red">1996</span>
            </h1>
            <p className="mt-4 text-neutral-300 text-sm sm:text-base max-w-md">
              Princeton Car Service has been serving the Princeton area since 1996, providing
              reliable and professional transportation for local residents, business travelers,
              and visitors.
            </p>
            <Link
              to="/reservation"
              className="mt-6 inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Learn More About Us <ArrowRight size={15} />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative h-[260px] sm:h-[360px] lg:h-[440px] rounded-lg overflow-hidden">
              <img
                src="/assets/hero/home-hero.jpg"
                alt="Princeton Car Services Chevrolet Suburban"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink from-0% via-ink/10 via-15% to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature Cards — pulled up to slightly overlap the hero */}
      <section className="relative bg-ink pb-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 -mt-8 sm:-mt-10 relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {featureCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={i * 0.08} className="h-full">
                <div className="relative h-full bg-[#141414] border border-hairline rounded-lg pl-6 pr-4 py-4 overflow-hidden">
                  <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-red" />
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm sm:text-base mb-1">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                        {card.body}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* The Chauffeur Experience — a short scroll-revealed journey */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-2 mb-3 justify-center">
              <span className="h-[2px] w-6 bg-brand-red" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
                The Experience
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink text-center mb-12">
              Every Ride, Told as a Journey
            </h2>
          </Reveal>

          <div ref={journeyRef} className="relative flex flex-col gap-12 sm:gap-16">
            {/* Scroll-driven progress line connecting each step, centered in the column gap */}
            <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px] bg-neutral-200" />
            <motion.div
              style={{ scaleY: journeyProgress, originY: 0 }}
              className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px] bg-brand-red"
            />

            {journeySteps.map((step, i) => {
              const reversed = i % 2 === 1;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: reversed ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`relative grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 items-center ${
                    reversed ? "sm:[direction:rtl]" : ""
                  }`}
                >
                  <div className={reversed ? "sm:[direction:ltr]" : ""}>
                    <div className="rounded-lg overflow-hidden border border-neutral-200 aspect-[4/3]">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className={reversed ? "sm:[direction:ltr]" : ""}>
                    <motion.span
                      style={i === 0 ? undefined : { backgroundColor: badgeColors[i] }}
                      className={`inline-flex w-8 h-8 rounded-full text-white text-sm font-bold items-center justify-center mb-3 ${
                        i === 0 ? "bg-brand-red" : ""
                      }`}
                    >
                      {i + 1}
                    </motion.span>
                    <h3 className="text-xl font-bold text-ink mb-2">{step.title}</h3>
                    <p className="text-neutral-600 text-sm sm:text-base">{step.body}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional details */}
      <section className="bg-charcoal py-12 sm:py-16 border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[2px] w-6 bg-brand-red" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-6">
              What's Included with Every Ride
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-lg border border-hairline bg-[#141414] p-5 sm:p-6">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                {aboutHighlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-neutral-200">
                    <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                      <Check size={10} className="text-white" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About FAQ */}
      <section className="bg-neutral-50 py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="About Us FAQ" align="center" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <FAQAccordion items={aboutFaqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Booking CTA */}
      <BookCta
        image="/assets/about/chauffeur-vehicle.jpg"
        title="Ready to ride with us?"
        subtitle="Experience the same reliable service Princeton has trusted since 1996."
      />
    </>
  );
}
