import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, BedDouble, CalendarRange, UtensilsCrossed } from "lucide-react";

const iconMap = {
  rooms: BedDouble,
  dining: UtensilsCrossed,
  events: CalendarRange,
};

export default function ServiceCard({ service }) {
  const Icon = iconMap[service.id] || BedDouble;

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="glass-card group overflow-hidden rounded-[1.75rem]"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
        <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-champagne text-ink shadow-lg">
          <Icon size={23} />
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-ink dark:text-pearl">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-ink/70 dark:text-pearl/70">{service.description}</p>
        <Link to={service.route} className="btn-secondary mt-6 w-full">
          Explore <ArrowRight size={17} />
        </Link>
      </div>
    </motion.article>
  );
}
