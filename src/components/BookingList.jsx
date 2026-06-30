import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, Mail, Pencil, ReceiptText, Trash2, Users, X } from "lucide-react";

export default function BookingList({ bookings, rooms, onEdit, onDelete }) {
  const [pendingDelete, setPendingDelete] = useState(null);

  const getRoom = (roomId) => rooms.find((room) => room.id === roomId);

  if (!bookings.length) {
    return (
      <div className="glass-card rounded-[1.75rem] p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald/10 text-emerald dark:bg-champagne/20 dark:text-champagne">
          <ReceiptText size={25} />
        </div>
        <h2 className="mt-5 text-2xl font-semibold text-ink dark:text-pearl">No bookings yet</h2>
        <p className="mt-3 text-sm leading-6 text-ink/60 dark:text-pearl/60">
          Create a reservation and it will appear here with edit and delete controls.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4">
        {bookings.map((booking, index) => {
          const room = getRoom(booking.roomId);

          return (
            <motion.article
              key={booking.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              className="glass-card rounded-[1.5rem] p-5"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald dark:text-champagne">
                    {room?.name || "Room unavailable"}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-ink dark:text-pearl">
                    {booking.guestName}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink/60 dark:text-pearl/60">
                    <span className="flex items-center gap-2">
                      <Mail size={16} /> {booking.email}
                    </span>
                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} /> {booking.checkIn} to {booking.checkOut}
                    </span>
                    <span className="flex items-center gap-2">
                      <Users size={16} /> {booking.guests} guests
                    </span>
                  </div>
                  {booking.notes && (
                    <p className="mt-3 text-sm leading-6 text-ink/60 dark:text-pearl/60">{booking.notes}</p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:items-center">
                  <div className="rounded-2xl border border-ink/10 bg-white/50 px-4 py-3 text-left dark:border-white/10 dark:bg-white/10 lg:text-right">
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                      Total
                    </span>
                    <span className="text-xl font-bold text-ink dark:text-pearl">
                      ${(booking.total || 0).toLocaleString()}
                    </span>
                  </div>
                  <button type="button" onClick={() => onEdit(booking)} className="btn-secondary">
                    <Pencil size={16} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(booking)}
                    className="btn-secondary border-clay/30 text-clay hover:border-clay hover:text-clay"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {pendingDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-ink/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-booking-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              className="w-full max-w-md rounded-[1.5rem] bg-pearl p-6 shadow-luxury dark:bg-ink"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="section-kicker">Confirm deletion</p>
                  <h2 id="delete-booking-title" className="mt-2 text-2xl font-semibold text-ink dark:text-pearl">
                    Delete this booking?
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingDelete(null)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-ink dark:border-white/10 dark:text-pearl"
                  aria-label="Close delete dialog"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="mt-4 text-sm leading-6 text-ink/60 dark:text-pearl/60">
                This removes the reservation for {pendingDelete.guestName}. The action updates localStorage
                immediately.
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
                  className="btn-primary flex-1 bg-clay hover:bg-clay/90 dark:bg-clay dark:text-pearl"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
