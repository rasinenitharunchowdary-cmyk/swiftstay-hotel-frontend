import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, BedDouble, Ruler, Star, Users } from "lucide-react";

export default function RoomCard({ room, featured = false }) {
  return (
    <motion.article
      layout
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="glass-card group overflow-hidden rounded-[1.75rem]"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-pearl/90 px-3 py-1 text-xs font-bold text-ink">
          {room.tag}
        </span>
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1 rounded-full bg-ink/80 px-3 py-1 text-sm font-semibold text-pearl backdrop-blur">
          <Star size={15} className="fill-champagne text-champagne" /> {room.rating}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald dark:text-champagne">
              {room.type}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink dark:text-pearl">{room.name}</h3>
          </div>
          <div className="text-right">
            <span className="block text-2xl font-bold text-ink dark:text-pearl">${room.price}</span>
            <span className="text-xs text-ink/50 dark:text-pearl/50">per night</span>
          </div>
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-6 text-ink/70 dark:text-pearl/70">
          {room.description}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3 text-sm text-ink/60 dark:text-pearl/70">
          <span className="flex items-center gap-2">
            <Users size={16} /> {room.guests}
          </span>
          <span className="flex items-center gap-2">
            <Ruler size={16} /> {room.size}
          </span>
          <span className="flex items-center gap-2">
            <BedDouble size={16} /> {featured ? "Featured" : "Ready"}
          </span>
        </div>

        <Link to={`/services/rooms/${room.id}`} className="btn-secondary mt-6 w-full">
          Details <ArrowRight size={17} />
        </Link>
      </div>
    </motion.article>
  );
}
