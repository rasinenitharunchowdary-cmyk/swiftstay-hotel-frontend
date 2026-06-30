import PageWrapper from "../components/PageWrapper";

const stats = [
  { label: "Guest satisfaction", value: "98%" },
  { label: "Rooms", value: "126" },
  { label: "Event spaces", value: "8" },
  { label: "Team members", value: "42" },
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

export default function About() {
  return (
    <PageWrapper>
      <section className="section-padding">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="section-kicker">About SwiftStay</p>
            <h1 className="section-title mt-3">A comfortable hotel with simple service</h1>
            <p className="mt-5 text-base leading-8 text-gray-600">
              SwiftStay is a city hotel built around calm rooms, useful services, and a reservation
              process that is easy for guests and staff to follow.
            </p>
            <p className="mt-4 text-base leading-8 text-gray-600">
              The team focuses on clean rooms, quick check-ins, reliable dining, and practical event
              support for business and family travel.
            </p>
          </div>

          <div className="overflow-hidden border border-gray-200 bg-white">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"
              alt="SwiftStay hotel lobby"
              className="h-[28rem] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article key={stat.label} className="glass-card p-5">
              <p className="text-3xl font-semibold text-gray-900">{stat.value}</p>
              <p className="mt-1 text-sm text-gray-700">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding border-y border-gray-200 bg-white">
        <div className="container-page">
          <div className="mb-10">
            <p className="section-kicker">Leadership</p>
            <h2 className="section-title mt-3">Team behind the stay</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden border border-gray-200 bg-white"
              >
                <img src={member.image} alt={member.name} className="h-64 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
