import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck, Timer, Smile } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import HighlightCard from "../components/HighlightCard";
import { contactInfo } from "../data/company";
import usePageMeta from "../hooks/usePageMeta";
import { isValidEmail, isValidName, sanitizeName } from "../utils/formValidation";

const emptyForm = { name: "", email: "", message: "" };

const whyUs = [
  { icon: Timer, title: "Fast Response", body: "We confirm most reservation requests within minutes, not hours." },
  { icon: ShieldCheck, title: "Licensed & Insured", body: "Every ride is covered — professional drivers, properly insured vehicles." },
  { icon: Smile, title: "Friendly, Local Service", body: "A Princeton-based team that knows the roads and the routine." },
];

export default function Contact() {
  usePageMeta(
    "Contact Us | Princeton Car Services",
    "Get in touch with Princeton Car Services for reservations, questions, or support.",
  );

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Name is required.";
    else if (!isValidName(form.name)) next.name = "Use letters, spaces, hyphens, or apostrophes only.";
    if (!form.email.trim()) {
      next.email = "Email is required.";
    } else if (!isValidEmail(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) next.message = "Message is required.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
      setForm(emptyForm);
    }
  }

  return (
    <>
      <PageHero title="Contact Us" subtitle="We're Here to Help" image="/assets/services/airport-transfer.jpg" />

      <section className="bg-neutral-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-8 items-stretch">
          <div className="h-full">
            <div className="h-full flex flex-col rounded-lg overflow-hidden border border-neutral-200 bg-white">
              <CardHeader eyebrow="Get in Touch" title="Visit, Call, or Message Us" />
              <div className="flex-1 flex flex-col">
                <div className="divide-y divide-neutral-200 px-1">
                  {contactInfo.phones.map((phone, i) => (
                    <InfoRow
                      key={phone}
                      icon={Phone}
                      category={i === 0 ? "Phone" : "Alternate Phone"}
                      value={phone}
                      href={`tel:${phone.replace(/[^0-9]/g, "")}`}
                    />
                  ))}
                  <InfoRow icon={Mail} category="Email" value={contactInfo.email} href={`mailto:${contactInfo.email}`} />
                  <InfoRow icon={MapPin} category="Service Area" value={contactInfo.city} />
                  <InfoRow icon={Clock} category="Hours" value={contactInfo.hours} />
                </div>

                <div className="relative h-64 sm:h-72 shrink-0">
                  <iframe
                    title="Princeton Car Services location map"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(contactInfo.city)}&output=embed`}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="eager"
                    allowFullScreen
                  />
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.city)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-3 top-3 rounded bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow hover:text-brand-red"
                  >
                    Open in Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="h-full">
            <div className="h-full flex flex-col rounded-lg overflow-hidden border border-neutral-200 bg-white">
              <CardHeader eyebrow="Send a Message" title="We'll Reply Within One Business Day" />
              <div className="flex-1 flex flex-col p-6">
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: "backOut" }}
                      className="flex-1 flex flex-col items-center justify-center text-center gap-3"
                    >
                      <CheckCircle2 size={40} className="text-brand-red" />
                      <h3 className="font-semibold text-ink text-lg">Message Sent</h3>
                      <p className="text-sm text-neutral-600 max-w-sm">
                        This is a frontend preview, so your message wasn't actually delivered — once
                        connected to our backend, we'll reply within one business day.
                      </p>
                      <button
                        onClick={() => setSent(false)}
                        className="mt-1 text-brand-red text-sm font-semibold hover:underline"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="flex flex-col gap-4"
                    >
                      <TextField label="Your Name" required autoComplete="name" maxLength={60} value={form.name} onChange={(v) => update("name", sanitizeName(v))} error={errors.name} />
                      <TextField label="Email Address" type="email" required autoComplete="email" maxLength={254} value={form.email} onChange={(v) => update("email", v)} error={errors.email} />
                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-medium text-neutral-600">
                          Your Message<span className="text-brand-red"> *</span>
                        </span>
                        <textarea
                          rows={6}
                          maxLength={2000}
                          value={form.message}
                          onChange={(e) => update("message", e.target.value)}
                          className={`w-full rounded-md border px-3 py-2.5 text-sm outline-none transition-colors resize-none ${
                            errors.message ? "border-brand-red" : "border-neutral-300 focus:border-brand-red"
                          }`}
                        />
                        {errors.message && <span className="text-xs text-brand-red">{errors.message}</span>}
                      </label>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold py-3.5 rounded-md transition-colors"
                      >
                        <Send size={16} /> Send Message
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
                <p className="mt-4 text-center text-[11px] tracking-wide text-neutral-400">
                  INSURED &amp; BONDED &middot; SERVING PRINCETON SINCE 1996 &middot; PROFESSIONAL DRIVERS
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-neutral-50 py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Why Choose Us" title="A Local Team You Can Rely On" align="center" />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {whyUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <HighlightCard icon={item.icon} title={item.title} description={item.body} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CardHeader({ eyebrow, title }) {
  return (
    <div className="relative bg-ink px-6 py-5 overflow-hidden">
      <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-brand-red/70" />
      <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-brand-red/70" />
      <div className="relative flex items-center gap-2 mb-1.5">
        <span className="h-[2px] w-5 bg-brand-red" />
        <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-red">{eyebrow}</span>
      </div>
      <h3 className="relative text-white font-bold text-lg sm:text-xl">{title}</h3>
    </div>
  );
}

function InfoRow({ icon: Icon, category, value, href }) {
  const content = (
    <motion.div
      whileHover={href ? { x: 4 } : undefined}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex items-center gap-3 px-5 py-3.5 group"
    >
      <motion.div
        whileHover={href ? { scale: 1.1, backgroundColor: "rgba(200,48,44,0.18)" } : undefined}
        transition={{ duration: 0.2 }}
        className="w-9 h-9 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0"
      >
        <Icon size={15} className="text-brand-red" />
      </motion.div>
      <div>
        <p className="text-[10px] font-semibold tracking-wider uppercase text-brand-red/80 mb-0.5">{category}</p>
        <p className="text-sm text-ink group-hover:text-brand-red transition-colors">{value}</p>
      </div>
    </motion.div>
  );
  return href ? <a href={href}>{content}</a> : content;
}

function TextField({ label, required, error, ...inputProps }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-neutral-600">
        {label}
        {required && <span className="text-brand-red"> *</span>}
      </span>
      <input
        {...inputProps}
        onChange={(e) => inputProps.onChange(e.target.value)}
        className={`w-full rounded-md border px-3 py-2.5 text-sm outline-none transition-colors ${
          error ? "border-brand-red" : "border-neutral-300 focus:border-brand-red"
        }`}
      />
      {error && <span className="text-xs text-brand-red">{error}</span>}
    </label>
  );
}
