import { Mail, MapPin } from "lucide-react";
import { contactInfo } from "../data/company";

export default function TopBar() {
  return (
    <div className="bg-brand-red text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 min-h-10 sm:h-11 flex flex-col sm:flex-row items-center justify-center sm:justify-between py-1 sm:py-0">
        <span className="flex items-center gap-1.5 font-semibold leading-tight">
          <MapPin size={13} className="shrink-0 sm:h-[15px] sm:w-[15px]" />
          {contactInfo.city}
        </span>
        <a
          href={`mailto:${contactInfo.email}`}
          className="flex items-center gap-1.5 font-semibold leading-tight hover:text-brand-red-light transition-colors"
        >
          <Mail size={13} className="shrink-0 sm:h-[15px] sm:w-[15px]" />
          {contactInfo.email}
        </a>
      </div>
    </div>
  );
}
