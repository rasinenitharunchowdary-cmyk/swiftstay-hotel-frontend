import { motion } from "motion/react";
import { Clock, ConciergeBell, CupSoda, UtensilsCrossed } from "lucide-react";
import { diningServices } from "../data/services";

export default function Dining() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid gap-8">
      <div className="relative overflow-hidden rounded-[2rem] shadow-luxury">
        <img
          src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1600&q=80"
          alt="SwiftStay dining room"
          className="h-[28rem] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
        <div className="absolute inset-y-0 left-0 flex max-w-2xl flex-col justify-end p-6 text-pearl sm:p-10">
          <p className="section-kicker text-champagne">Dining route</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Restaurant, lounge, and private tables</h2>
          <p className="mt-4 text-sm leading-7 text-pearl/75">
            Food service is presented as real hotel content with service cards, hours, and operational
            categories for a polished nested route.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {diningServices.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.07 }}
            className="glass-card rounded-[1.5rem] p-6"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald/10 text-emerald dark:bg-champagne/20 dark:text-champagne">
              {index === 0 ? <UtensilsCrossed size={23} /> : index === 1 ? <CupSoda size={23} /> : <ConciergeBell size={23} />}
            </div>
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-emerald dark:text-champagne">
              {service.type}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink dark:text-pearl">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-ink/60 dark:text-pearl/60">{service.description}</p>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-ink dark:text-pearl">
              <Clock size={16} /> {service.time}
            </p>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
