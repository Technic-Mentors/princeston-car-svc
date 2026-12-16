import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function BookCta({ image, title, subtitle, to = "/reservation", buttonText = "Book a Ride" }) {
  return (
    <section className="relative bg-ink py-14 sm:py-16 overflow-hidden">
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 from-5% via-ink/55 via-35% to-transparent to-65%" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white [text-shadow:_0_2px_14px_rgb(0_0_0_/_85%)]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-neutral-200 text-sm sm:text-base [text-shadow:_0_1px_10px_rgb(0_0_0_/_85%)]">
              {subtitle}
            </p>
          )}
        </div>
        <Link
          to={to}
          className="shrink-0 inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
        >
          {buttonText} <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
