import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ChevronRight, Heart, ArrowUp, ExternalLink } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";
import logo from "../assets/brand/princeton-emblem.png";
import { contactInfo } from "../data/company";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Fleet", to: "/fleet" },
  { label: "Rates", to: "/rates" },
  { label: "Gallery", to: "/gallery" },
];

const serviceLinks = [
  { label: "Local Town Rides", to: "/services#local-town-rides" },
  { label: "Airport Transfers", to: "/services#airport-transfers" },
  { label: "Train Station Transfers", to: "/services#train-station-transfers" },
];

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer className="relative bg-white border-t border-neutral-200 text-neutral-600 overflow-hidden">
      <div
        aria-hidden
        className="absolute -left-10 -bottom-16 w-48 h-48 bg-brand-red/20 rotate-45 pointer-events-none"
      />

      {/* Slowly crossfading vehicle silhouettes — purely decorative */}
      <svg
        aria-hidden
        viewBox="0 0 200 60"
        className="hidden sm:block absolute right-4 bottom-2 w-64 h-auto pointer-events-none"
      >
        <path
          className="animate-silhouette-a"
          d="M10,45 L18,45 Q22,30 40,28 L70,28 Q78,18 100,18 L130,18 Q142,28 150,28 L185,28 Q192,30 192,40 L192,45 L10,45 Z"
          fill="#e5e5e5"
        />
        <path
          className="animate-silhouette-b"
          d="M8,45 L14,45 Q16,34 30,33 L55,33 Q62,22 85,20 L140,20 Q150,22 156,33 L186,33 Q192,34 192,42 L192,45 L8,45 Z"
          fill="#e5e5e5"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-5 gap-6">
        <div className="col-span-2 md:col-span-1">
          <img src={logo} alt="Princeton Car Services" className="h-28 w-auto mb-2" />
          <p className="text-sm mb-0.5">Your Local Transportation Partner</p>
          <p className="text-xs text-neutral-500 mb-3">
            Reliable, professional rides across Princeton and Mercer County since 1996.
          </p>
          <Link
            to="/reservation"
            className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-4 py-2 rounded-md transition-all hover:scale-[1.03] active:scale-95"
          >
            Book a Ride
          </Link>
        </div>

        <div>
          <h3 className="text-ink font-semibold text-sm mb-2">Quick Links</h3>
          <ul className="flex flex-col gap-1.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="flex items-center gap-1 hover:text-brand-red transition-colors">
                  <ChevronRight size={14} className="text-brand-red shrink-0" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-ink font-semibold text-sm mb-2">Our Services</h3>
          <ul className="flex flex-col gap-1.5 text-sm">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="flex items-center gap-1 hover:text-brand-red transition-colors">
                  <ChevronRight size={14} className="text-brand-red shrink-0" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-ink font-semibold text-sm mb-2">Contact Us</h3>
          <ul className="flex flex-col gap-2 text-sm">
            {contactInfo.phones.map((phone) => (
              <li key={phone} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-brand-red/15 flex items-center justify-center shrink-0">
                  <Phone size={12} className="text-brand-red" />
                </span>
                <a href={`tel:${phone.replace(/[^0-9]/g, "")}`} className="hover:text-brand-red transition-colors">
                  {phone}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-brand-red/15 flex items-center justify-center shrink-0">
                <Mail size={12} className="text-brand-red" />
              </span>
              <a href={`mailto:${contactInfo.email}`} className="hover:text-brand-red transition-colors break-all">
                {contactInfo.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-brand-red/15 flex items-center justify-center shrink-0">
                <MapPin size={12} className="text-brand-red" />
              </span>
              {contactInfo.city}
            </li>
          </ul>
          <div className="flex items-center gap-3 mt-3">
            <a href={contactInfo.social.facebook} aria-label="Facebook" className="hover:text-brand-red transition-colors">
              <FacebookIcon size={16} />
            </a>
            <a href={contactInfo.social.instagram} aria-label="Instagram" className="hover:text-brand-red transition-colors">
              <InstagramIcon size={16} />
            </a>
            <a href={contactInfo.social.linkedin} aria-label="LinkedIn" className="hover:text-brand-red transition-colors">
              <LinkedinIcon size={16} />
            </a>
          </div>
        </div>

        <div className="col-span-2 md:col-span-1">
          <h3 className="text-ink font-semibold text-sm mb-2">Find Us</h3>
          <div className="relative h-36 sm:h-40 overflow-hidden rounded-lg border border-neutral-200">
            <iframe
              title="Princeton Car Services map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(contactInfo.city)}&output=embed`}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
            />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.city)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-white px-2.5 py-1.5 text-xs font-semibold text-blue-600 shadow hover:text-brand-red"
            >
              Maps <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-neutral-200">
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-center text-xs">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3 text-center">
            <p>&copy; {new Date().getFullYear()} Princeton Car Services. All Rights Reserved.</p>
            <p className="flex items-center gap-1 text-neutral-500">
              Developed with <Heart size={11} className="text-brand-red fill-brand-red" /> by{" "}
              <a
                href="https://technicmentors.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-neutral-700 hover:text-brand-red transition-colors"
              >
                TechnicMentors
              </a>
            </p>
          </div>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="absolute right-4 lg:right-8 w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-brand-red hover:border-brand-red transition-colors"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
