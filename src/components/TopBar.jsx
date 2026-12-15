import { Phone, MapPin } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { contactInfo } from "../data/company";

export default function TopBar() {
  return (
    <div className="hidden sm:block bg-ink text-neutral-300 text-xs">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-9 flex items-center justify-between">
        <div className="flex items-center gap-5">
          {contactInfo.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone size={13} className="text-brand-red" />
              {phone}
            </a>
          ))}
          <span className="flex items-center gap-1.5 text-neutral-400">
            <MapPin size={13} className="text-brand-red" />
            {contactInfo.city}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={contactInfo.social.facebook}
            aria-label="Facebook"
            className="hover:text-brand-red transition-colors"
          >
            <FacebookIcon size={14} />
          </a>
          <a
            href={contactInfo.social.instagram}
            aria-label="Instagram"
            className="hover:text-brand-red transition-colors"
          >
            <InstagramIcon size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
