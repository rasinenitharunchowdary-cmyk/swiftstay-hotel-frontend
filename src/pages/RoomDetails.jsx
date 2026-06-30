import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, CalendarPlus, CheckCircle2, Star, Users } from "lucide-react";
import { rooms } from "../data/rooms";

export default function RoomDetails() {
  const { roomId } = useParams();
  const room = rooms.find((item) => item.id === roomId);

  if (!room) {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-[1.75rem] p-8 text-center">
        <h2 className="text-2xl font-semibold text-ink dark:text-pearl">Room not found</h2>
        <p className="mt-2 text-sm text-ink/60 dark:text-pearl/60">
          The requested room id does not exist in the local room data.
        </p>
        <Link to="/services/rooms" className="btn-primary mt-6">
          <ArrowLeft size={17} /> Back to rooms
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid gap-8">
      <Link to="/services/rooms" className="btn-secondary w-fit">
        <ArrowLeft size={17} /> Back to rooms
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <div className="overflow-hidden rounded-[2rem] shadow-luxury">
          <img src={room.image} alt={room.name} className="h-[34rem] w-full object-cover" />
        </div>

        <div className="glass-card rounded-[2rem] p-6 sm:p-8">
          <p className="section-kicker">Room details via useParams</p>
          <h1 className="mt-3 text-3xl font-semibold text-ink dark:text-pearl sm:text-4xl">{room.name}</h1>
          <p className="mt-4 text-sm leading-7 text-ink/70 dark:text-pearl/70">{room.description}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-ink/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/10">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                Price
              </span>
              <p className="mt-2 text-2xl font-bold text-ink dark:text-pearl">${room.price}</p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/10">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                Guests
              </span>
              <p className="mt-2 flex items-center gap-2 text-2xl font-bold text-ink dark:text-pearl">
                <Users size={19} /> {room.guests}
              </p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/10">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                Rating
              </span>
              <p className="mt-2 flex items-center gap-2 text-2xl font-bold text-ink dark:text-pearl">
                <Star size={19} className="fill-champagne text-champagne" /> {room.rating}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold text-ink dark:text-pearl">Amenities</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {room.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white/50 px-4 py-3 text-sm font-semibold text-ink/70 dark:bg-white/10 dark:text-pearl/70"
                >
                  <CheckCircle2 size={16} className="text-emerald dark:text-champagne" /> {amenity}
                </span>
              ))}
            </div>
          </div>

          <Link to="/bookings" className="btn-primary mt-8 w-full">
            <CalendarPlus size={18} /> Create booking
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
