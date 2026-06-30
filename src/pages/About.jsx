import { motion } from "motion/react";
import { Crown, Gem, Leaf, LineChart, Star, Users } from "lucide-react";
import PageWrapper from "../components/PageWrapper";

const stats = [
  { label: "Guest satisfaction", value: "98%", icon: Star },
  { label: "Rooms managed", value: "126", icon: Crown },
  { label: "Event spaces", value: "8", icon: Users },
  { label: "Local partners", value: "42", icon: LineChart },
];

const team = [
  {
    name: "Maya Rao",
    role: "General Manager",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Dev Kapoor",
    role: "Guest Experience Lead",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Leena Shah",
    role: "Events Director",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80",
  },
];

const timeline = [
  {
    year: "2018",
    title: "Boutique roots",
    description: "SwiftStay opened with a service model focused on detailed guest memory and calm design.",
  },
  {
    year: "2021",
    title: "Expanded service desk",
    description: "Room, dining, and event teams moved into one coordinated digital booking workflow.",
  },
  {
    year: "2024",
    title: "Modern booking platform",
    description: "The frontend experience was refined around responsive discovery, CRUD reservations, and profiles.",
  },
  {
    year: "2026",
    title: "Hospitality intelligence",
    description: "SwiftStay continues to prioritize fast decisions, rich stay context, and warm service operations.",
  },
];

export default function About() {
  return (
    <PageWrapper>
      <section className="section-padding">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="section-kicker">About SwiftStay</p>
            <h1 className="section-title mt-3">A modern hotel story with operational discipline</h1>
            <p className="mt-5 text-base leading-8 text-ink/70 dark:text-pearl/70">
              SwiftStay blends the grace of a boutique hotel with the clarity of modern management
              software. The application is structured for real hotel workflows: service exploration,
              room details, booking operations, contact validation, profile preferences, and API-backed
              review states.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald/10 px-4 py-2 text-sm font-semibold text-emerald dark:bg-champagne/20 dark:text-champagne">
                <Leaf size={17} /> Local-first hospitality
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-clay/10 px-4 py-2 text-sm font-semibold text-clay">
                <Gem size={17} /> Luxury details
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-luxury">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"
              alt="SwiftStay hotel lobby"
              className="h-[34rem] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/20 bg-white/10 p-5 text-pearl backdrop-blur">
              <p className="text-sm uppercase tracking-[0.24em] text-champagne">Guest promise</p>
              <p className="mt-2 text-xl font-semibold">Precise service without losing warmth.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="glass-card rounded-[1.5rem] p-5"
              >
                <Icon className="text-emerald dark:text-champagne" size={25} />
                <p className="mt-5 text-3xl font-bold text-ink dark:text-pearl">{stat.value}</p>
                <p className="mt-2 text-sm text-ink/60 dark:text-pearl/60">{stat.label}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="section-padding bg-white/40 dark:bg-white/5">
        <div className="container-page">
          <div className="mb-10">
            <p className="section-kicker">Leadership</p>
            <h2 className="section-title mt-3">Team behind the stay</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((member, index) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="glass-card overflow-hidden rounded-[1.5rem]"
              >
                <img src={member.image} alt={member.name} className="h-72 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-ink dark:text-pearl">{member.name}</h3>
                  <p className="mt-1 text-sm text-ink/60 dark:text-pearl/60">{member.role}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <div className="mb-10">
            <p className="section-kicker">Timeline</p>
            <h2 className="section-title mt-3">How the platform matured</h2>
          </div>
          <div className="relative grid gap-6 before:absolute before:left-5 before:top-4 before:hidden before:h-[calc(100%-2rem)] before:w-px before:bg-emerald/25 md:before:block">
            {timeline.map((item, index) => (
              <motion.article
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="relative grid gap-4 md:grid-cols-[4rem_1fr]"
              >
                <div className="z-10 grid h-10 w-10 place-items-center rounded-full bg-ink text-sm font-bold text-pearl dark:bg-champagne dark:text-ink">
                  {index + 1}
                </div>
                <div className="glass-card rounded-[1.5rem] p-5">
                  <p className="text-sm font-semibold text-emerald dark:text-champagne">{item.year}</p>
                  <h3 className="mt-2 text-xl font-semibold text-ink dark:text-pearl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/60 dark:text-pearl/60">{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
