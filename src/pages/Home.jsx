import Hero from "../components/Hero";
import PageWrapper from "../components/PageWrapper";
import RoomCard from "../components/RoomCard";
import { featuredRooms } from "../data/rooms";

const whyChoose = [
  {
    title: "Easy reservations",
    description: "Create, update, and review bookings without a complicated process.",
  },
  {
    title: "Guest preferences",
    description: "Save room choices, transfer needs, and comfort preferences in the profile area.",
  },
  {
    title: "Clear services",
    description: "Rooms, dining, and events are separated into focused sections that are easy to scan.",
  },
];

export default function Home() {
  return (
    <PageWrapper>
      <Hero />

      <section className="section-padding">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Featured rooms</p>
              <h2 className="section-title mt-3">Popular room choices</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-gray-600">
              A few guest favorites with straightforward pricing and room details.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} featured />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-y border-gray-200 bg-white">
        <div className="container-page">
          <div>
            <p className="section-kicker">Why choose us</p>
            <h2 className="section-title mt-3">Simple planning for short and long stays</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-600">
              SwiftStay keeps the main hotel tasks in one place, from selecting a room to saving guest details.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {whyChoose.map((item) => (
              <article key={item.title} className="rounded-md border border-gray-200 bg-white shadow-sm p-5">
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-700">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
