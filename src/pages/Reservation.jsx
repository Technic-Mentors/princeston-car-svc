import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, ShieldCheck, ArrowRight, ArrowLeft, Check, Clock3, PhoneCall, BadgePercent, Quote, Car } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import VehiclePicker from "../components/VehiclePicker";
import FAQAccordion from "../components/FAQAccordion";
import { airportLocations, allPickupLocations } from "../data/locations";
import { fleet, maxPassengerCapacity } from "../data/fleet";
import { contactInfo, testimonials } from "../data/company";
import { reservationFaqs } from "../data/faq";
import usePageMeta from "../hooks/usePageMeta";
import {
  isValidEmail,
  isValidLuggageDescription,
  isValidName,
  isValidPhoneNumber,
  sanitizeName,
  sanitizeFlightNumber,
  sanitizePhoneNumber,
} from "../utils/formValidation";

const afterBookingSteps = [
  { icon: CheckCircle2, title: "Confirmation", body: "Our team reviews your request and confirms pricing with you directly." },
  { icon: Car, title: "Driver Assigned", body: "A professional chauffeur is assigned to your trip." },
  { icon: Clock3, title: "Pickup Reminder", body: "We reach out before pickup to confirm your details." },
];

const trustPoints = [
  { icon: ShieldCheck, label: "Insured & Bonded" },
  { icon: Clock3, label: "On-Time Pickups" },
  { icon: PhoneCall, label: "Easy to Reach" },
  { icon: BadgePercent, label: "Transparent Pricing" },
];

const MIN_ADVANCE_DAYS = 3;

const stepLabels = [
  { key: "form", label: "Details" },
  { key: "review", label: "Review" },
  { key: "success", label: "Confirmed" },
];

function StepProgress({ step }) {
  const activeIndex = stepLabels.findIndex((s) => s.key === step);
  return (
    <div className="flex items-center mb-6">
      {stepLabels.map((s, i) => {
        const isDone = i < activeIndex;
        const isActive = i === activeIndex;
        return (
          <div key={s.key} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <motion.span
                animate={{
                  backgroundColor: isDone || isActive ? "#C8302C" : "#ffffff",
                  borderColor: isDone || isActive ? "#C8302C" : "#d4d4d4",
                  scale: isActive ? 1.15 : 1,
                }}
                transition={{ duration: 0.3 }}
                className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold"
              >
                {isDone ? (
                  <Check size={14} className="text-white" strokeWidth={3} />
                ) : (
                  <span className={isActive ? "text-white" : "text-neutral-400"}>{i + 1}</span>
                )}
              </motion.span>
              <span
                className={`text-[11px] font-medium whitespace-nowrap ${
                  isActive || isDone ? "text-brand-red" : "text-neutral-400"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < stepLabels.length - 1 && (
              <div className="flex-1 h-0.5 bg-neutral-200 mx-2 mb-5 overflow-hidden rounded-full">
                <motion.div
                  initial={false}
                  animate={{ scaleX: isDone ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{ originX: 0 }}
                  className="h-full bg-brand-red"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  pickupDate: "",
  pickupTime: "",
  pickupLocation: "",
  dropoffLocation: "",
  airline: "",
  flightNumber: "",
  vehicleType: "",
  passengers: "1",
  luggage: "",
};

function todayPlusDays(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  return Math.round((target - today) / 86400000);
}

export default function Reservation() {
  usePageMeta(
    "Book a Ride | Princeton Car Services",
    "Reserve your local, airport, or train station ride with Princeton Car Services online in minutes.",
  );

  const [params] = useSearchParams();
  const [step, setStep] = useState("form"); // form | review | success
  const [form, setForm] = useState({
    ...emptyForm,
    pickupLocation: params.get("pickup") || "",
    dropoffLocation: params.get("dropoff") || "",
    pickupDate: params.get("date") || "",
    pickupTime: params.get("time") || "",
    passengers: params.get("passengers") || "1",
  });
  const [errors, setErrors] = useState({});
  const isAirportBooking =
    airportLocations.includes(form.pickupLocation) ||
    airportLocations.includes(form.dropoffLocation);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const fieldsToClear = field === "passengers" ? ["passengers", "vehicleType"] : [field];
      if (!fieldsToClear.some((key) => prev[key])) return prev;
      const next = { ...prev };
      fieldsToClear.forEach((key) => delete next[key]);
      return next;
    });
  }

  function validate() {
    const next = {};
    if (!form.firstName.trim()) next.firstName = "First name is required.";
    else if (!isValidName(form.firstName)) next.firstName = "Use letters, spaces, hyphens, or apostrophes only.";
    if (!form.lastName.trim()) next.lastName = "Last name is required.";
    else if (!isValidName(form.lastName)) next.lastName = "Use letters, spaces, hyphens, or apostrophes only.";
    if (!form.email.trim()) {
      next.email = "Email is required.";
    } else if (!isValidEmail(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!form.phone.trim()) next.phone = "Mobile phone is required.";
    else if (!isValidPhoneNumber(form.phone)) next.phone = "Enter 10–15 digits only.";
    if (!form.pickupDate) {
      next.pickupDate = "Pickup date is required.";
    } else if (daysUntil(form.pickupDate) < MIN_ADVANCE_DAYS) {
      next.pickupDate = `Online reservations require at least ${MIN_ADVANCE_DAYS} days' notice. Please call us for sooner pickups.`;
    }
    if (!form.pickupTime) next.pickupTime = "Pickup time is required.";
    if (!form.pickupLocation) next.pickupLocation = "Pickup location is required.";
    if (!form.dropoffLocation) next.dropoffLocation = "Drop-off location is required.";
    if (
      isAirportBooking &&
      form.flightNumber.trim() &&
      !/^[A-Z0-9](?:[A-Z0-9 -]*[A-Z0-9])?$/.test(form.flightNumber.trim())
    ) {
      next.flightNumber = "Enter a valid flight number using letters and numbers.";
    }
    if (!form.vehicleType) next.vehicleType = "Please select a vehicle type.";
    const passengerCount = Number(form.passengers);
    if (!form.passengers || !Number.isInteger(passengerCount) || passengerCount < 1 || passengerCount > maxPassengerCapacity) {
      next.passengers = `Enter a whole number between 1 and ${maxPassengerCapacity}. Call us for larger groups.`;
    }
    const selectedVehicle = fleet.find((vehicle) => vehicle.name === form.vehicleType);
    if (
      selectedVehicle &&
      Number.isInteger(passengerCount) &&
      passengerCount > selectedVehicle.passengerCapacity
    ) {
      next.vehicleType = `${selectedVehicle.name} accommodates up to ${selectedVehicle.passengerCapacity} passengers. Choose a larger vehicle.`;
    }
    if (!isValidLuggageDescription(form.luggage)) {
      next.luggage = "Use letters, numbers, and common punctuation only.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validate()) setStep("review");
  }

  function handleConfirm() {
    setStep("success");
  }

  function handleReset() {
    setForm(emptyForm);
    setErrors({});
    setStep("form");
  }

  return (
    <>
      <PageHero
        title="Reservation"
        subtitle="Book Your Ride with Ease"
        image="/assets/hero/reservation-hero.jpg"
      />

      {/* Trust strip */}
      <section className="bg-charcoal py-6">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {trustPoints.map((point, i) => (
            <Reveal key={point.label} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center gap-2 text-center"
              >
                <point.icon size={16} className="text-brand-red shrink-0" />
                <span className="text-neutral-300 text-xs sm:text-sm font-medium">{point.label}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Trust quote, right before the form */}
      <section className="bg-neutral-50 py-10 sm:py-12 border-b border-neutral-200">
        <div className="max-w-2xl mx-auto px-4 lg:px-8 text-center">
          <Reveal>
            <Quote size={26} className="text-brand-red/40 mx-auto mb-3" />
            <p className="text-neutral-700 text-base sm:text-lg leading-relaxed italic">
              "{testimonials[0].quote}"
            </p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-sm font-semibold text-ink">{testimonials[0].author}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-8">
          <Reveal>
            <div className="bg-charcoal rounded-lg p-5 sm:p-6 flex flex-col gap-4 h-full">
              <div className="flex items-center gap-2 text-brand-red font-semibold">
                <AlertTriangle size={18} />
                <span>On Line Reservation</span>
              </div>
              <p className="text-white text-lg font-bold leading-snug">
                Require Minimum 3 Days in Advance
              </p>
              <p className="text-neutral-300 text-sm">
                If Pick Up is within 3 days, Call Us.
              </p>
              <div className="h-px bg-hairline my-1" />
              <div className="flex flex-col gap-2 text-sm text-neutral-300">
                <a href={`mailto:${contactInfo.email}`} className="hover:text-brand-red transition-colors break-all">
                  {contactInfo.email}
                </a>
                {contactInfo.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/[^0-9]/g, "")}`} className="hover:text-brand-red transition-colors">
                    Phone: {phone}
                  </a>
                ))}
                <span>{contactInfo.hours}</span>
              </div>
              <div className="h-px bg-hairline my-1" />
              <div className="flex items-start gap-2 text-xs text-neutral-400">
                <ShieldCheck size={16} className="text-brand-red shrink-0 mt-0.5" />
                <span>
                  We never collect card numbers through this form. Payment is arranged securely
                  with your driver or through a PCI-compliant provider once your ride is confirmed.
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <StepProgress step={step} />
            <AnimatePresence mode="wait">
            {step === "form" && (
              <motion.form
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField label="First Name" required autoComplete="given-name" maxLength={60} value={form.firstName} onChange={(v) => update("firstName", sanitizeName(v))} error={errors.firstName} />
                  <TextField label="Last Name" required autoComplete="family-name" maxLength={60} value={form.lastName} onChange={(v) => update("lastName", sanitizeName(v))} error={errors.lastName} />
                  <TextField label="Email" type="email" required autoComplete="email" maxLength={254} value={form.email} onChange={(v) => update("email", v)} error={errors.email} />
                  <TextField label="Mobile Phone (digits only)" type="tel" inputMode="numeric" pattern="[0-9]{10,15}" autoComplete="tel" maxLength={15} placeholder="10–15 digits" required value={form.phone} onChange={(v) => update("phone", sanitizePhoneNumber(v))} error={errors.phone} />
                  <TextField
                    label="Pickup Date"
                    type="date"
                    required
                    min={todayPlusDays(0)}
                    value={form.pickupDate}
                    onChange={(v) => update("pickupDate", v)}
                    error={errors.pickupDate}
                  />
                  <TextField label="Pickup Time" type="time" required value={form.pickupTime} onChange={(v) => update("pickupTime", v)} error={errors.pickupTime} />
                  <SelectField
                    label="Pickup Location"
                    required
                    value={form.pickupLocation}
                    onChange={(v) => update("pickupLocation", v)}
                    options={allPickupLocations}
                    error={errors.pickupLocation}
                  />
                  <SelectField
                    label="Drop-off Location"
                    required
                    value={form.dropoffLocation}
                    onChange={(v) => update("dropoffLocation", v)}
                    options={allPickupLocations}
                    error={errors.dropoffLocation}
                  />
                  {isAirportBooking && (
                    <>
                      <TextField
                        label="Airline (optional)"
                        maxLength={60}
                        placeholder="e.g. United Airlines"
                        value={form.airline}
                        onChange={(v) => update("airline", v)}
                        error={errors.airline}
                      />
                      <TextField
                        label="Flight Number (optional)"
                        maxLength={12}
                        placeholder="e.g. UA1234"
                        value={form.flightNumber}
                        onChange={(v) => update("flightNumber", sanitizeFlightNumber(v))}
                        error={errors.flightNumber}
                      />
                    </>
                  )}
                  <TextField
                    label="Number of Passengers"
                    type="number"
                    min="1"
                    max={maxPassengerCapacity}
                    step="1"
                    required
                    value={form.passengers}
                    onChange={(v) => update("passengers", v)}
                    error={errors.passengers}
                  />
                  <TextField
                    label="Luggage Information"
                    placeholder="e.g. 2 suitcases, 1 carry-on"
                    maxLength={120}
                    value={form.luggage}
                    onChange={(v) => update("luggage", v)}
                    error={errors.luggage}
                  />
                </div>

                <VehiclePicker
                  vehicles={fleet}
                  value={form.vehicleType}
                  onChange={(v) => update("vehicleType", v)}
                  error={errors.vehicleType}
                  passengerCount={Number(form.passengers)}
                />

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold py-3.5 rounded-md transition-colors"
                >
                  Review Reservation <ArrowRight size={16} />
                </button>
              </motion.form>
            )}

            {step === "review" && (
              <motion.div
                key="review"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-5"
              >
                <h2 className="text-xl font-bold text-ink">Review Your Reservation</h2>
                <div className="rounded-lg border border-neutral-200 divide-y divide-neutral-200">
                  <ReviewRow label="Name" value={`${form.firstName} ${form.lastName}`} />
                  <ReviewRow label="Email" value={form.email} />
                  <ReviewRow label="Mobile Phone" value={form.phone} />
                  <ReviewRow label="Pickup" value={`${form.pickupDate} at ${form.pickupTime}`} />
                  <ReviewRow label="Pickup Location" value={form.pickupLocation} />
                  <ReviewRow label="Drop-off Location" value={form.dropoffLocation} />
                  {isAirportBooking && (
                    <>
                      <ReviewRow label="Airline" value={form.airline || "Not provided"} />
                      <ReviewRow label="Flight Number" value={form.flightNumber || "Not provided"} />
                    </>
                  )}
                  <ReviewRow label="Vehicle Type" value={form.vehicleType} />
                  <ReviewRow label="Passengers" value={form.passengers} />
                  <ReviewRow label="Luggage" value={form.luggage || "—"} />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setStep("form")}
                    className="inline-flex items-center justify-center gap-2 border border-neutral-300 text-ink text-sm font-semibold py-3 rounded-md hover:border-ink transition-colors"
                  >
                    <ArrowLeft size={16} /> Edit Details
                  </button>
                  <button
                    onClick={handleConfirm}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold py-3 rounded-md transition-colors"
                  >
                    Submit Reservation <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: "backOut" }}
                className="flex flex-col items-center text-center gap-4 py-10"
              >
                <CheckCircle2 size={48} className="text-brand-red" />
                <h2 className="text-xl font-bold text-ink">Reservation Request Received</h2>
                <p className="text-neutral-600 text-sm max-w-sm">
                  Thanks, {form.firstName}. This is a frontend preview, so no request was actually
                  sent — once connected to our booking system, you'll receive a confirmation email
                  and a call to confirm pickup details.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-2 inline-flex items-center gap-1.5 text-brand-red text-sm font-semibold hover:gap-2 transition-all"
                >
                  Book Another Ride <ArrowRight size={15} />
                </button>
              </motion.div>
            )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>

      {/* Booking FAQ */}
      <section className="bg-neutral-50 py-12 sm:py-16 border-t border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="Booking FAQ" align="center" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <FAQAccordion items={reservationFaqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* After You Book */}
      <section className="bg-charcoal py-12 sm:py-16 border-t border-hairline">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What's Next"
              title="What Happens After You Book"
              align="center"
              dark
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {afterBookingSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="h-full flex flex-col items-center text-center gap-3 bg-ink border border-hairline rounded-lg p-6">
                  <span className="w-11 h-11 rounded-full bg-brand-red flex items-center justify-center shrink-0">
                    <step.icon size={20} className="text-white" />
                  </span>
                  <h3 className="text-white font-semibold">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function fieldWrapperClass(error) {
  return `w-full rounded-md border px-3 py-2.5 text-sm outline-none transition-colors ${
    error ? "border-brand-red" : "border-neutral-300 focus:border-brand-red"
  }`;
}

function TextField({ label, required, error, ...inputProps }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-neutral-600">
        {label}
        {required && <span className="text-brand-red"> *</span>}
      </span>
      <input {...inputProps} onChange={(e) => inputProps.onChange(e.target.value)} className={fieldWrapperClass(error)} />
      {error && <span className="text-xs text-brand-red">{error}</span>}
    </label>
  );
}

function SelectField({ label, required, error, value, onChange, options }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-neutral-600">
        {label}
        {required && <span className="text-brand-red"> *</span>}
      </span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={fieldWrapperClass(error)}>
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-brand-red">{error}</span>}
    </label>
  );
}

function ReviewRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
      <span className="text-neutral-500">{label}</span>
      <span className="font-medium text-ink text-right">{value}</span>
    </div>
  );
}
