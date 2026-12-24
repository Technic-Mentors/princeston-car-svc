import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import logo from "../assets/brand/princeton-emblem.png";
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
  return `group relative text-base xl:text-lg font-semibold transition-colors hover:text-brand-red ${
    isActive ? "text-brand-red" : "text-ink"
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
    <header className="bg-white backdrop-blur border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 h-[68px] sm:h-[82px] lg:h-[96px] xl:h-[108px] flex items-center justify-between gap-2 sm:gap-6">
        <Link to="/" className="flex items-center shrink-0" onClick={() => setMobileOpen(false)}>
          <img
            src={logo}
            alt="Princeton Car Services"
            className="h-[64px] w-auto object-contain sm:h-[78px] lg:h-[92px] xl:h-[104px]"
          />
        </Link>

        <nav className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-8">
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

        <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 lg:hidden">
          {contactInfo.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/[^0-9]/g, "")}`}
              className="inline-flex items-center gap-1 whitespace-nowrap text-brand-red text-[clamp(0.875rem,4.5vw,1.25rem)] font-extrabold leading-tight hover:text-brand-red-dark transition-colors"
            >
              <Phone size={12} className="shrink-0 text-brand-red" />
              {phone.replace(/^(\d{3})-(\d{3})-(\d{4})$/, "($1) $2-$3")}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex flex-col items-end gap-0.5 shrink-0">
          {contactInfo.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/[^0-9]/g, "")}`}
              className="inline-flex items-center gap-2 whitespace-nowrap text-brand-red font-extrabold text-[30px] xl:text-[36px] leading-none hover:text-brand-red-dark transition-colors"
            >
              <Phone size={24} className="shrink-0 text-brand-red" />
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
