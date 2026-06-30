import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Bookings", path: "/bookings" },
  { label: "Contact", path: "/contact" },
  { label: "Profile", path: "/profile" },
];

const getNavClass = ({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <nav className="container-page flex min-h-16 items-center justify-between gap-4 py-3">
        <Link to="/" className="flex items-center gap-3 text-gray-900">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-blue-600 text-sm font-bold text-white">
            S
          </span>
          <span>
            <span className="block text-lg font-bold leading-tight">SwiftStay</span>
            <span className="text-xs text-gray-500">Hotel booking</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={getNavClass} end={item.path === "/"}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-md border border-gray-300 bg-white p-2 text-gray-700 shadow-sm lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-gray-200 bg-white py-3 lg:hidden">
          <div className="container-page grid gap-2">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={getNavClass} end={item.path === "/"}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
