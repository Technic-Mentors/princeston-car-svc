import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page Not Found | Princeton Car Services");

  return (
    <section className="min-h-[60vh] flex items-center justify-center bg-ink">
      <div className="text-center px-4 py-20">
        <p className="text-brand-red text-sm font-semibold tracking-[0.2em] uppercase mb-3">
          404
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Page Not Found</h1>
        <p className="text-neutral-400 max-w-md mx-auto mb-6">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
        >
          Back to Home <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
