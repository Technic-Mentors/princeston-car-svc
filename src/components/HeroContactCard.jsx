import { motion } from "framer-motion";
import { Phone, MapPin, Mail, Car } from "lucide-react";
import { contactInfo } from "../data/company";

export default function HeroContactCard({ delay = 0.25 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="relative w-full mb-8 lg:mb-0 lg:absolute lg:w-[430px] xl:w-[500px] lg:right-4 xl:right-8 lg:top-1/2 lg:-translate-y-1/2"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink/40 backdrop-blur-md shadow-2xl p-6 sm:p-7">
        <span className="absolute -top-4 -left-4 w-16 h-16 rounded-2xl bg-brand-red rotate-12 opacity-80 blur-[2px] pointer-events-none" />

        <div className="relative flex items-start gap-3.5 pb-5 sm:pb-6">
          <span className="shrink-0 w-14 h-14 rounded-full bg-brand-red flex items-center justify-center">
            <Phone size={22} className="text-white" />
          </span>
          <div>

            {contactInfo.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/[^0-9]/g, "")}`}
                className="block text-white font-extrabold text-2xl sm:text-3xl leading-tight whitespace-nowrap hover:text-brand-red-light transition-colors"
              >
                {phone.replace(/^(\d{3})-(\d{3})-(\d{4})$/, "($1) $2-$3")}
              </a>
            ))}
          </div>
        </div>

        <div className="relative flex items-start gap-3.5 py-5 sm:py-6 border-t border-white/10">
          <span className="shrink-0 w-14 h-14 rounded-full bg-brand-red flex items-center justify-center">
            <Mail size={22} className="text-white" />
          </span>
          <div>

            <p className="text-white font-extrabold text-xl sm:text-2xl break-all leading-tight">
              {contactInfo.email}
            </p>
          </div>
        </div>

        <div className="relative flex items-start gap-3.5 pt-5 sm:pt-6 border-t border-white/10">
          <span className="shrink-0 w-14 h-14 rounded-full bg-brand-red flex items-center justify-center">
            <MapPin size={22} className="text-white" />
          </span>
          <div>
            
            <p className="text-white font-extrabold text-xl sm:text-2xl leading-tight">{contactInfo.city}</p>
          </div>
        </div>

        <div className="relative mt-6 flex items-center gap-2">
          <span className="flex-1 h-px bg-brand-red/50" />
          <Car size={20} className="text-brand-red shrink-0" />
          <span className="flex-1 h-px bg-brand-red/50" />
        </div>
      </div>
    </motion.div>
  );
}
