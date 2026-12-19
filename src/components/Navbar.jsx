import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import logo from "../assets/brand/logo.png";
import { contactInfo } from "../data/company";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  {
    label: "Services",
    to: "/services",
    children: [
      { label: "Local Town Rides", to: "/services#local-town-rides" },
      { label: "Airport Transfers", to: "/services#airport-transfers" },
      { label: "Train Station Transfers", to: "/services#train-station-transfers" },
    ],
  },
  { label: "Fleet", to: "/fleet" },
  { label: "Rates", to: "/rates" },
  { label: "Contact", to: "/contact" },
];

function linkClass({ isActive }) {
  return `group relative text-sm font-medium transition-colors hover:text-brand-red ${
    isActive ? "text-brand-red" : "text-neutral-200"
  }`;
}

function NavUnderline({ isActive }) {
  return (
    <span
      className={`absolute left-0 -bottom-1.5 h-[2px] bg-brand-red transition-all duration-300 ${
        isActive ? "w-full" : "w-0 group-hover:w-full"
      }`}
    />
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="bg-white lg:bg-ink/95 backdrop-blur border-b border-neutral-200 lg:border-hairline">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 h-20 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
        <Link to="/" className="flex items-center shrink-0" onClick={() => setMobileOpen(false)}>
          <img
            src={logo}
            alt="Princeton Car Services"
            className="h-12 w-[112px] object-contain min-[360px]:w-[150px] sm:h-10 sm:w-auto xl:h-auto xl:w-[190px]"
          />
        </Link>

        <nav className="hidden lg:flex lg:ml-6 lg:mr-auto items-center gap-5 xl:gap-6">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <NavLink to={link.to} className={linkClass}>
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-1">
                        {link.label}
                        <ChevronDown size={14} />
                      </span>
                      <NavUnderline isActive={isActive} />
                    </>
                  )}
                </NavLink>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full pt-3 w-60"
                    >
                      <div className="rounded-md border border-hairline bg-charcoal shadow-xl overflow-hidden">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.to}
                            className="block px-4 py-2.5 text-sm text-neutral-200 hover:bg-charcoal-light hover:text-brand-red transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink key={link.label} to={link.to} className={linkClass} end={link.to === "/"}>
                {({ isActive }) => (
                  <>
                    {link.label}
                    <NavUnderline isActive={isActive} />
                  </>
                )}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden lg:flex flex-row items-center gap-1 xl:gap-3">
          {contactInfo.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-1.5 whitespace-nowrap text-brand-red font-extrabold text-xl lg:text-3xl xl:text-4xl 2xl:text-5xl leading-tight hover:text-brand-red-light transition-colors"
            >
              <Phone size={20} className="shrink-0 lg:h-6 lg:w-6 xl:h-7 xl:w-7 2xl:h-8 2xl:w-8" />
              {phone}
            </a>
          ))}
        </div>

        <div className="flex lg:hidden flex-col items-center gap-0.5">
          {contactInfo.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-1 whitespace-nowrap text-brand-red text-sm font-extrabold leading-tight"
            >
              <Phone size={14} className="shrink-0" />
              {phone.replace(/^(\d{3})-(\d{3})-(\d{4})$/, "($1) $2-$3")}
            </a>
          ))}
        </div>

        <button
          className="lg:hidden shrink-0 rounded-full bg-neutral-100 p-2 text-ink hover:bg-neutral-200 transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-neutral-200 bg-white"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2.5 text-sm font-medium text-ink hover:text-brand-red"
                  >
                    {link.label}
                  </NavLink>
                  {link.children && (
                    <div className="pl-4 flex flex-col">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to}
                          onClick={() => setMobileOpen(false)}
                          className="py-2 text-sm text-neutral-600 hover:text-brand-red"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/reservation"
                onClick={() => setMobileOpen(false)}
                className="mt-2 text-center bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors"
              >
                Book a Ride
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
