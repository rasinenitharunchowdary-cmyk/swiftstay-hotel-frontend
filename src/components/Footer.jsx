import { Link } from "react-router-dom";
import { Facebook, Hotel, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = [
  { label: "Rooms", path: "/services/rooms" },
  { label: "Dining", path: "/services/dining" },
  { label: "Events", path: "/services/events" },
  { label: "Bookings", path: "/bookings" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-pearl dark:border-white/10">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <Link to="/" className="mb-5 inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-champagne text-ink">
              <Hotel size={23} />
            </span>
            <span>
              <span className="block text-lg font-bold">SwiftStay</span>
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-champagne">
                Modern hospitality
              </span>
            </span>
          </Link>
          <p className="max-w-md text-sm leading-7 text-pearl/70">
            A polished hotel management and booking interface for reservations, guest profiles,
            service discovery, and premium stay planning.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, index) => (
              <a
                key={index}
                href="#top"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-pearl/75 transition hover:border-champagne hover:text-champagne"
                aria-label="Social media link"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-champagne">
            Explore
          </h2>
          <div className="grid gap-3">
            {footerLinks.map((link) => (
              <Link key={link.path} to={link.path} className="text-sm text-pearl/70 transition hover:text-champagne">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-champagne">
            Contact
          </h2>
          <div className="grid gap-3 text-sm text-pearl/70">
            <span className="flex items-center gap-3">
              <MapPin size={17} /> 18 Lakefront Avenue, Hyderabad
            </span>
            <span className="flex items-center gap-3">
              <Phone size={17} /> +91 40 5555 0198
            </span>
            <span className="flex items-center gap-3">
              <Mail size={17} /> reservations@swiftstay.example
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-page flex flex-col gap-2 text-xs text-pearl/60 sm:flex-row sm:items-center sm:justify-between">
          <span>Copyright 2026 SwiftStay. All rights reserved.</span>
          <span>Build command: npm run build | Publish directory: dist</span>
        </div>
      </div>
    </footer>
  );
}
