import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Rooms", path: "/services/rooms" },
  { label: "Dining", path: "/services/dining" },
  { label: "Events", path: "/services/events" },
  { label: "Bookings", path: "/bookings" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white text-gray-700">
      <div className="container-page grid gap-6 py-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <Link to="/" className="mb-3 inline-flex items-center gap-2 text-base font-semibold text-gray-900">
            <span className="grid h-7 w-7 place-items-center rounded bg-blue-600 text-xs text-white">S</span>
            <span>SwiftStay</span>
          </Link>
          <p className="max-w-md text-sm leading-6 text-gray-700">
            Comfortable rooms, dining, event spaces, and a simple reservation desk for guests and staff.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-gray-900">
            Explore
          </h2>
          <div className="grid gap-3">
            {footerLinks.map((link) => (
              <Link key={link.path} to={link.path} className="text-sm text-blue-700 hover:underline">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-gray-900">
            Contact
          </h2>
          <div className="grid gap-2 text-sm text-gray-700">
            <span>18 Lakefront Avenue, Hyderabad</span>
            <span>+91 40 5555 0198</span>
            <span>reservations@swiftstay.example</span>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-300 py-4">
        <div className="container-page flex flex-col gap-2 text-xs text-gray-600 sm:flex-row sm:items-center sm:justify-between">
          <span>Copyright 2026 SwiftStay. All rights reserved.</span>
          <span>Hyderabad, India</span>
        </div>
      </div>
    </footer>
  );
}
