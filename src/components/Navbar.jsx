import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Hotel, Menu, Moon, Sun, X } from "lucide-react";
import { useAppContext } from "../context/AppContext";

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
  const { profile, toggleTheme } = useAppContext();
  const isDark = profile.preferences.theme === "dark";

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-pearl/90 backdrop-blur-xl dark:border-white/10 dark:bg-ink/90">
      <nav className="container-page flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-pearl shadow-lg shadow-ink/20 dark:bg-champagne dark:text-ink">
            <Hotel size={23} />
          </span>
          <span>
            <span className="block text-lg font-bold leading-tight text-ink dark:text-pearl">
              SwiftStay
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald dark:text-champagne">
              Hotels
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <motion.div key={item.path} whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
              <NavLink to={item.path} className={getNavClass} end={item.path === "/"}>
                {item.label}
              </NavLink>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={toggleTheme}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/75 text-ink shadow-sm transition hover:border-emerald hover:text-emerald dark:border-white/10 dark:bg-white/10 dark:text-pearl dark:hover:text-champagne"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/75 text-ink shadow-sm lg:hidden dark:border-white/10 dark:bg-white/10 dark:text-pearl"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="border-t border-ink/10 bg-pearl/95 px-4 py-4 shadow-xl lg:hidden dark:border-white/10 dark:bg-ink/95"
          >
            <div className="container-page grid gap-2 px-0">
              {navItems.map((item) => (
                <NavLink key={item.path} to={item.path} className={getNavClass} end={item.path === "/"}>
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
