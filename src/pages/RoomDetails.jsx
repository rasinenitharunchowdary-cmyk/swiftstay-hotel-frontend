import { Link, useParams } from "react-router-dom";
import { rooms } from "../data/rooms";

export default function RoomDetails() {
  const { roomId } = useParams();
  const room = rooms.find((item) => item.id === roomId);

  if (!room) {
    return (
      <div className="glass-card p-8 text-center">
        <h2 className="text-xl font-semibold text-gray-900">Room not found</h2>
        <p className="mt-2 text-sm text-gray-600">
          The room you requested is not available.
        </p>
        <Link to="/services/rooms" className="btn-primary mt-6">
          Back to rooms
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8">
      <Link to="/services/rooms" className="btn-secondary w-fit">
        Back to rooms
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <div className="overflow-hidden border border-gray-200 bg-white">
          <img src={room.image} alt={room.name} className="h-[30rem] w-full object-cover" />
        </div>

        <div className="glass-card p-6 sm:p-8">
          <p className="section-kicker">{room.type}</p>
          <h1 className="mt-3 text-3xl font-semibold text-gray-900">{room.name}</h1>
          <p className="mt-4 text-sm leading-7 text-gray-600">{room.description}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-md border border-gray-200 bg-white shadow-sm p-4">
              <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Price
              </span>
              <p className="mt-2 text-2xl font-semibold text-gray-900">${room.price}</p>
            </div>
            <div className="rounded-md border border-gray-200 bg-white shadow-sm p-4">
              <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Guests
              </span>
              <p className="mt-2 text-2xl font-semibold text-gray-900">{room.guests}</p>
            </div>
            <div className="rounded-md border border-gray-200 bg-white shadow-sm p-4">
              <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Rating
              </span>
              <p className="mt-2 text-2xl font-semibold text-gray-900">{room.rating}</p>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-900">Amenities</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {room.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="bg-gray-50 px-4 py-3 text-sm font-medium text-gray-700"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          <Link to="/bookings" className="btn-primary mt-8 w-full">
            Create booking
          </Link>
        </div>
      </div>
    </div>
  );
}
