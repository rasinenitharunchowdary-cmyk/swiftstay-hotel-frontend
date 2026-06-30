import { NavLink, Outlet } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import ServiceCard from "../components/ServiceCard";
import { serviceHighlights } from "../data/services";

const nestedLinks = [
  { label: "Rooms", path: "rooms" },
  { label: "Dining", path: "dining" },
  { label: "Events", path: "events" },
];

const nestedClass = ({ isActive }) =>
  `inline-flex items-center justify-center px-2 py-1 text-sm font-medium ${
    isActive
      ? "text-blue-700 underline"
      : "text-gray-700 hover:underline"
  }`;

export default function Services() {
  return (
    <PageWrapper>
      <section className="section-padding">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="section-kicker">Services</p>
              <h1 className="section-title mt-3">Rooms, dining, and events</h1>
              <p className="mt-5 text-base leading-8 text-gray-600">
                Choose a room, check food and lounge options, or review spaces for meetings and celebrations.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {serviceHighlights.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {nestedLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={nestedClass}>
                {link.label}
              </NavLink>
            ))}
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
