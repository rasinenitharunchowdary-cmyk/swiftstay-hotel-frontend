import { useState } from "react";

export default function BookingList({ bookings, rooms, onEdit, onDelete }) {
  const [pendingDelete, setPendingDelete] = useState(null);

  const getRoom = (roomId) => rooms.find((room) => room.id === roomId);

  if (!bookings.length) {
    return (
      <div className="glass-card p-8 text-center">
        <h2 className="text-xl font-semibold text-gray-900">No bookings yet</h2>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          Create a reservation and it will appear here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4">
        {bookings.map((booking) => {
          const room = getRoom(booking.roomId);

          return (
            <article
              key={booking.id}
              className="glass-card p-5"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">
                    {room?.name || "Room unavailable"}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-gray-900">
                    {booking.guestName}
                  </h3>
                  <div className="mt-3 grid gap-1 text-sm text-gray-700">
                    <span>{booking.email}</span>
                    <span>{booking.checkIn} to {booking.checkOut}</span>
                    <span>{booking.guests} guests</span>
                  </div>
                  {booking.notes && (
                    <p className="mt-3 text-sm leading-6 text-gray-700">{booking.notes}</p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:items-center">
                  <div className="rounded-md border border-gray-200 bg-white shadow-sm px-4 py-3 text-left lg:text-right">
                    <span className="block text-xs font-medium uppercase tracking-wide text-gray-600">
                      Total
                    </span>
                    <span className="text-xl font-semibold text-gray-900">
                      ${(booking.total || 0).toLocaleString()}
                    </span>
                  </div>
                  <button type="button" onClick={() => onEdit(booking)} className="btn-secondary">
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(booking)}
                    className="btn-secondary border-red-200 text-red-700 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {pendingDelete && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-booking-title"
        >
          <div className="w-full max-w-md border border-gray-300 bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="section-kicker">Confirm deletion</p>
                <h2 id="delete-booking-title" className="mt-2 text-xl font-semibold text-gray-900">
                  Delete this booking?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="border border-gray-400 px-3 py-1 text-gray-700"
                aria-label="Close delete dialog"
              >
                Close
              </button>
            </div>
            <p className="mt-4 text-sm leading-6 text-gray-700">
              This removes the reservation for {pendingDelete.guestName}.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => setPendingDelete(null)} className="btn-secondary flex-1">
                Keep booking
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete(pendingDelete.id);
                  setPendingDelete(null);
                }}
                className="btn-primary flex-1 bg-red-600 hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
