import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import logo from "../assets/brand/logo.png";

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
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 sm:top-11 z-40 bg-ink/95 backdrop-blur border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center shrink-0" onClick={() => setMobileOpen(false)}>
          <img src={logo} alt="Princeton Car Services" className="h-10 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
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

        <div className="hidden lg:block">
          <button
            onClick={() => navigate("/reservation")}
            className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors"
          >
            Book a Ride &rarr;
          </button>
        </div>

        <button
          className="lg:hidden text-white"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-hairline bg-ink"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2.5 text-sm font-medium text-neutral-200 hover:text-brand-red"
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
                          className="py-2 text-sm text-neutral-400 hover:text-brand-red"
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
