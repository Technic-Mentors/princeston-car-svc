import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { testimonials } from "../data/company";

function ReviewerInitials({ author }) {
  const initials = author
    .split(/[,\s]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-red/10 text-sm font-bold text-brand-red">
      {initials}
    </span>
  );
}

function ReviewCard({ review, preview = false }) {
  return (
    <article
      aria-hidden={preview || undefined}
      className={`flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-5 text-left shadow-sm sm:p-6 ${
        preview ? "overflow-hidden" : "shadow-xl shadow-black/10"
      }`}
    >
      <Quote className="mb-3 h-7 w-7 shrink-0 text-brand-red/50" />
      <p className={`text-sm leading-relaxed text-neutral-700 ${preview ? "line-clamp-2" : ""}`}>
        “{review.quote}”
      </p>
      <div className="mt-5 flex items-center gap-3 border-t border-neutral-100 pt-4">
        <ReviewerInitials author={review.author} />
        <span className="min-w-0 truncate text-sm font-semibold text-ink">{review.author}</span>
      </div>
    </article>
  );
}

export default function HomeTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = testimonials[activeIndex];
  const previousReview = testimonials[(activeIndex - 1 + testimonials.length) % testimonials.length];
  const nextReview = testimonials[(activeIndex + 1) % testimonials.length];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % testimonials.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  function showPreviousReview() {
    setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  }

  function showNextReview() {
    setActiveIndex((index) => (index + 1) % testimonials.length);
  }

  return (
    <section className="bg-neutral-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="Customer Reviews" title="What Our Customers Say" align="center" />
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-8 max-w-5xl">
          <div
            className="relative min-h-[260px] sm:min-h-[280px]"
            aria-label="Customer reviews"
            aria-roledescription="carousel"
          >
            <div className="absolute left-0 top-1/2 z-0 hidden h-[220px] w-[37%] -translate-y-1/2 flex-col opacity-50 blur-[2px] sm:flex">
              <ReviewCard review={previousReview} preview />
            </div>
            <div className="absolute right-0 top-1/2 z-0 hidden h-[220px] w-[37%] -translate-y-1/2 flex-col opacity-50 blur-[2px] sm:flex">
              <ReviewCard review={nextReview} preview />
            </div>

            <button
              type="button"
              onClick={showPreviousReview}
              aria-label="Previous review"
              className="absolute left-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-neutral-200 bg-white p-2 text-ink transition-colors hover:border-brand-red hover:text-brand-red sm:left-2"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="absolute inset-x-10 top-1/2 z-20 -translate-y-1/2 sm:inset-x-[19%]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeReview.author}
                  initial={{ opacity: 0, y: 0, scale: 0.96 }}
                  animate={{ opacity: 1, y: -8, scale: 1 }}
                  exit={{ opacity: 0, y: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="min-h-[190px]"
                  aria-live="polite"
                >
                  <ReviewCard review={activeReview} />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={showNextReview}
              aria-label="Next review"
              className="absolute right-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-neutral-200 bg-white p-2 text-ink transition-colors hover:border-brand-red hover:text-brand-red sm:right-2"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            {testimonials.map((review, index) => (
              <button
                key={review.author}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show review ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex ? "w-6 bg-brand-red" : "w-2 bg-neutral-300"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
