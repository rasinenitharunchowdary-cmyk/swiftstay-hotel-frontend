import { motion } from "motion/react";
import { Award, BadgeCheck, Clock, HeartHandshake, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import Hero from "../components/Hero";
import PageWrapper from "../components/PageWrapper";
import RoomCard from "../components/RoomCard";
import { featuredRooms } from "../data/rooms";
import { useFetch } from "../hooks/useFetch";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const whyChoose = [
  {
    title: "Fast reservations",
    description: "Clear availability and structured booking flows keep every reservation easy to manage.",
    icon: Clock,
  },
  {
    title: "Premium service memory",
    description: "Profile preferences help teams prepare quieter floors, transfers, dining notes, and repeat details.",
    icon: HeartHandshake,
  },
  {
    title: "Operational clarity",
    description: "Room, dining, event, and booking views use consistent patterns for a trainer-friendly codebase.",
    icon: ShieldCheck,
  },
];

export default function Home() {
  const {
    data: users,
    loading,
    error,
    success,
    refetch,
  } = useFetch("https://jsonplaceholder.typicode.com/users");

  const testimonials = (users || []).slice(0, 3);

  return (
    <PageWrapper>
      <Hero />

      <section className="section-padding">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Featured rooms</p>
              <h2 className="section-title mt-3">Rooms designed for polished stays</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-ink/60 dark:text-pearl/60">
              Each room category includes real booking constraints, pricing, details, and routing so the
              frontend demonstrates practical list rendering and nested navigation.
            </p>
          </div>

          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {featuredRooms.map((room) => (
              <motion.div key={room.id} variants={cardVariants}>
                <RoomCard room={room} featured />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-ink text-pearl">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="section-kicker text-champagne">Why choose us</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-pearl sm:text-4xl">
              A frontend built like a working hotel desk
            </h2>
            <p className="mt-5 text-sm leading-7 text-pearl/70">
              SwiftStay combines elegant presentation with real application behavior: route-driven
              service pages, CRUD booking persistence, context preferences, validation, API states,
              and responsive layout decisions.
            </p>
          </div>

          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1"
          >
            {whyChoose.map((item) => {
              const Icon = item.icon;
              return (
                <motion.article
                  variants={cardVariants}
                  key={item.title}
                  className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur"
                >
                  <Icon className="text-champagne" size={25} />
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-pearl/70">{item.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Customer voices</p>
              <h2 className="section-title mt-3">Fetched partner reviews</h2>
            </div>
            <button type="button" onClick={refetch} className="btn-secondary w-fit">
              <RefreshCw size={17} /> Refresh API data
            </button>
          </div>

          {loading && (
            <div className="grid gap-5 md:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="glass-card h-56 animate-pulse rounded-[1.5rem] p-5" />
              ))}
            </div>
          )}

          {error && (
            <div className="glass-card rounded-[1.5rem] p-6">
              <p className="text-sm font-semibold text-clay">API error</p>
              <p className="mt-2 text-sm text-ink/60 dark:text-pearl/60">{error}</p>
            </div>
          )}

          {success && (
            <motion.div
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
              initial="hidden"
              animate="show"
              className="grid gap-5 md:grid-cols-3"
            >
              {testimonials.map((user, index) => (
                <motion.article key={user.id} variants={cardVariants} className="glass-card rounded-[1.5rem] p-6">
                  <div className="flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald/10 text-emerald dark:bg-champagne/20 dark:text-champagne">
                      {index === 0 ? <Award size={23} /> : index === 1 ? <BadgeCheck size={23} /> : <Sparkles size={23} />}
                    </div>
                    <span className="rounded-full bg-white/60 px-3 py-1 text-xs font-bold text-ink dark:bg-white/10 dark:text-pearl">
                      API success
                    </span>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-ink/70 dark:text-pearl/70">
                    "{user.company.catchPhrase}" made our planning smoother and more personal.
                  </p>
                  <div className="mt-5 border-t border-ink/10 pt-4 dark:border-white/10">
                    <h3 className="font-semibold text-ink dark:text-pearl">{user.name}</h3>
                    <p className="text-sm text-ink/50 dark:text-pearl/50">{user.company.name}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
