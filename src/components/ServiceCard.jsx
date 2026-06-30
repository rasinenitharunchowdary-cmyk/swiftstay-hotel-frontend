import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
  return (
    <article className="glass-card overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="h-40 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-5">
        <p className="text-sm font-medium text-blue-700">{service.id}</p>
        <h3 className="mt-1 text-lg font-semibold text-gray-900">{service.title}</h3>
        <p className="mt-2 text-sm leading-6 text-gray-700">{service.description}</p>
        <Link to={service.route} className="btn-secondary mt-6 w-full">
          Explore
        </Link>
      </div>
    </article>
  );
}
