import { Phone, MapPin } from "lucide-react";
import { contactInfo } from "../data/company";

export default function TopBar() {
  return (
    <div className="sticky top-0 z-50 hidden sm:block bg-ink text-neutral-300 text-sm">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-11 flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-semibold text-white">
          <MapPin size={14} className="text-brand-red" />
          {contactInfo.city}
        </span>
        <div className="flex items-center gap-5">
          {contactInfo.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-1.5 font-bold text-white hover:text-brand-red-light transition-colors"
            >
              <Phone size={14} className="text-brand-red" />
              {phone}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
