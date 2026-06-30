import { motion } from "motion/react";
import { CalendarCheck, Clapperboard, Flower2, Presentation } from "lucide-react";
import { eventServices } from "../data/services";

const inclusions = [
  "Dedicated event coordinator",
  "Custom dining and beverage plans",
  "Guest room block support",
  "AV, staging, and vendor coordination",
];

export default function Events() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid gap-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.82fr]">
        <div className="glass-card rounded-[2rem] p-6 sm:p-8">
          <p className="section-kicker">Events route</p>
          <h2 className="mt-3 text-3xl font-semibold text-ink dark:text-pearl sm:text-4xl">
            Conferences, weddings, launches, and private celebrations
          </h2>
          <p className="mt-4 text-sm leading-7 text-ink/70 dark:text-pearl/70">
            Event services are modeled as reusable lists with meaningful capacity details, inclusions,
            and routing-ready content for trainers to inspect.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {inclusions.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-2xl border border-ink/10 bg-white/50 px-4 py-3 text-sm font-semibold text-ink/70 dark:border-white/10 dark:bg-white/10 dark:text-pearl/70"
              >
                <CalendarCheck size={16} className="text-emerald dark:text-champagne" /> {item}
              </span>
            ))}
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=80"
          alt="SwiftStay event room"
          className="h-full min-h-[24rem] rounded-[2rem] object-cover shadow-luxury"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {eventServices.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.07 }}
            className="glass-card rounded-[1.5rem] p-6"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-clay/10 text-clay">
              {index === 0 ? <Presentation size={23} /> : index === 1 ? <Flower2 size={23} /> : <Clapperboard size={23} />}
            </div>
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-emerald dark:text-champagne">
              {service.capacity}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink dark:text-pearl">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-ink/60 dark:text-pearl/60">{service.description}</p>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
