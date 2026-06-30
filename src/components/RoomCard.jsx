import { Link } from "react-router-dom";

export default function RoomCard({ room, featured = false }) {
  return (
    <article className="glass-card overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="h-52 overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-blue-700">{room.type}</p>
            <h3 className="mt-1 text-lg font-semibold text-gray-900">{room.name}</h3>
          </div>
          <div className="text-right">
            <span className="block text-lg font-semibold text-gray-900">${room.price}</span>
            <span className="text-xs text-gray-600">per night</span>
          </div>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-700">
          {room.description}
        </p>

        <div className="mt-4 grid gap-2 text-sm text-gray-600 sm:grid-cols-3">
          <span className="rounded bg-gray-50 px-2 py-1">{room.guests} guests</span>
          <span className="rounded bg-gray-50 px-2 py-1">{room.size}</span>
          <span className="rounded bg-gray-50 px-2 py-1">{featured ? "Featured" : room.tag}</span>
        </div>

        <Link to={`/services/rooms/${room.id}`} className="btn-secondary mt-6 w-full">
          Details
        </Link>
      </div>
    </article>
  );
}
