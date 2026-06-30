import { eventServices } from "../data/services";

const inclusions = [
  "Dedicated event coordinator",
  "Custom dining and beverage plans",
  "Guest room block support",
  "AV, staging, and vendor coordination",
];

export default function Events() {
  return (
    <div className="grid gap-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.82fr]">
        <div className="glass-card p-6 sm:p-8">
          <p className="section-kicker">Events</p>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900 sm:text-3xl">
            Conferences, weddings, launches, and private celebrations
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600">
            Plan meetings and celebrations with room blocks, food service, AV support, and a coordinator.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {inclusions.map((item) => (
              <span
                key={item}
                className="rounded-md border border-gray-200 bg-white shadow-sm px-4 py-3 text-sm font-medium text-gray-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=80"
          alt="SwiftStay event room"
          className="h-full min-h-[24rem] border border-gray-200 object-cover"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {eventServices.map((service) => (
          <article
            key={service.title}
            className="glass-card p-6"
          >
            <p className="text-sm font-medium text-gray-500">
              {service.capacity}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-gray-900">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-gray-600">{service.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
