import { NavLink, Outlet } from "react-router-dom";
import { motion } from "motion/react";
import { BedDouble, CalendarRange, UtensilsCrossed } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import ServiceCard from "../components/ServiceCard";
import { serviceHighlights } from "../data/services";

const nestedLinks = [
  { label: "Rooms", path: "rooms", icon: BedDouble },
  { label: "Dining", path: "dining", icon: UtensilsCrossed },
  { label: "Events", path: "events", icon: CalendarRange },
];

const nestedClass = ({ isActive }) =>
  `inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${
    isActive
      ? "bg-ink text-pearl shadow-lg shadow-ink/20 dark:bg-champagne dark:text-ink"
      : "border border-ink/10 bg-white/60 text-ink/70 hover:border-emerald hover:text-emerald dark:border-white/10 dark:bg-white/10 dark:text-pearl/70 dark:hover:text-champagne"
  }`;

export default function Services() {
  return (
    <PageWrapper>
      <section className="section-padding">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="section-kicker">Services</p>
              <h1 className="section-title mt-3">Everything a premium stay needs</h1>
              <p className="mt-5 text-base leading-8 text-ink/70 dark:text-pearl/70">
                Explore nested service routes for room categories, dining experiences, event planning,
                and individual room details. The service area uses Outlet, NavLink, useSearchParams,
                and useParams in the child routes.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {serviceHighlights.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                >
                  <ServiceCard service={service} />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {nestedLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink key={link.path} to={link.path} className={nestedClass}>
                  <Icon size={17} /> {link.label}
                </NavLink>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="container-page">
          <Outlet />
        </div>
      </section>
    </PageWrapper>
  );
}
