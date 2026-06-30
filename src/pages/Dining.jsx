import { diningServices } from "../data/services";

export default function Dining() {
  return (
    <div className="grid gap-8">
      <div className="overflow-hidden border border-gray-200 bg-white">
        <img
          src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1600&q=80"
          alt="SwiftStay dining room"
          className="h-72 w-full object-cover"
        />
        <div className="p-6">
          <p className="section-kicker">Dining</p>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900">Restaurant, lounge, and private tables</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
            Choose from all-day dining, a cocktail lounge, and private meals for special occasions.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {diningServices.map((service) => (
          <article
            key={service.title}
            className="glass-card p-6"
          >
            <p className="text-sm font-medium text-gray-500">
              {service.type}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-gray-900">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-gray-600">{service.description}</p>
            <p className="mt-5 text-sm font-medium text-gray-900">{service.time}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
