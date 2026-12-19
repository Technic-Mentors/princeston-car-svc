import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Plane, Calendar, Clock, Users } from "lucide-react";
import { allPickupLocations } from "../data/locations";
import { maxPassengerCapacity } from "../data/fleet";

const fieldClass =
  "bg-transparent text-white text-sm font-medium outline-none border-none appearance-none w-full py-0.5 [color-scheme:dark]";

export default function BookingSearch() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    passengers: "1",
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams(form).toString();
    navigate(`/reservation?${params}`);
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
      className="relative z-20 -mt-8 sm:-mt-10 w-full"
    >
      <div className="bg-charcoal border-y border-hairline shadow-xl p-4 sm:p-5 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 lg:gap-0 lg:divide-x lg:divide-hairline">
        <Field icon={MapPin} label="Pickup Location">
          <select
            required
            value={form.pickup}
            onChange={(e) => update("pickup", e.target.value)}
            className={fieldClass}
          >
            <option value="">Select Location</option>
            {allPickupLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </Field>

        <Field icon={Plane} label="Drop-off Location">
          <select
            required
            value={form.dropoff}
            onChange={(e) => update("dropoff", e.target.value)}
            className={fieldClass}
          >
            <option value="">Select Location</option>
            {allPickupLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </Field>

        <Field icon={Calendar} label="Pick Up Date">
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
            className={fieldClass}
          />
        </Field>

        <Field icon={Clock} label="Pick Up Time">
          <input
            type="time"
            required
            value={form.time}
            onChange={(e) => update("time", e.target.value)}
            className={fieldClass}
          />
        </Field>

        <Field icon={Users} label="Passengers">
          <select
            required
            value={form.passengers}
            onChange={(e) => update("passengers", e.target.value)}
            className={fieldClass}
          >
            {Array.from({ length: maxPassengerCapacity }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} Passenger{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </Field>

        <div className="flex items-center lg:pl-4 pt-2 lg:pt-0">
          <button
            type="submit"
            className="w-full bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold py-3 rounded-md transition-colors"
          >
            Check Availability
          </button>
        </div>
      </div>
    </motion.form>
  );
}

function Field({ icon: Icon, label, children }) {
  return (
    <div className="flex items-center gap-2.5 px-1 lg:px-4 py-1">
      <Icon size={18} className="text-brand-red shrink-0" />
      <div className="flex flex-col w-full min-w-0">
        <span className="text-[11px] uppercase tracking-wide text-neutral-400">{label}</span>
        {children}
      </div>
    </div>
  );
}
