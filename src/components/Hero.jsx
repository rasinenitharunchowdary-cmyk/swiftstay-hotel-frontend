import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { roomTypes } from "../data/rooms";

export default function Hero() {
  const navigate = useNavigate();
  const [criteria, setCriteria] = useState({
    type: "",
    guests: "2",
    maxPrice: "450",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCriteria((currentCriteria) => ({
      ...currentCriteria,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();

    if (criteria.type) params.set("type", criteria.type);
    if (criteria.guests) params.set("guests", criteria.guests);
    if (criteria.maxPrice) params.set("maxPrice", criteria.maxPrice);

    navigate(`/services/rooms?${params.toString()}`);
  };

  return (
    <section className="border-b border-gray-200 bg-gradient-to-br from-white via-blue-50 to-gray-100">
      <div className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_380px] lg:items-center">
        <div className="max-w-2xl">
          <p className="section-kicker">Hotel bookings in Hyderabad</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-gray-950 sm:text-5xl">
            SwiftStay
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-gray-700 sm:text-lg">
            Book comfortable rooms, check dining options, and manage reservations from one simple hotel site.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate("/bookings")}
              className="btn-primary"
            >
              Manage bookings
            </button>
            <button
              type="button"
              onClick={() => navigate("/services/rooms")}
              className="btn-secondary"
            >
              View rooms
            </button>
          </div>

          <div className="mt-8 grid gap-3 text-sm text-gray-700 sm:grid-cols-3">
            <span className="rounded-md border border-gray-200 bg-white/80 px-3 py-2">24-hour desk</span>
            <span className="rounded-md border border-gray-200 bg-white/80 px-3 py-2">Room booking</span>
            <span className="rounded-md border border-gray-200 bg-white/80 px-3 py-2">Dining and events</span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <p className="section-kicker">Search rooms</p>
            <h2 className="mt-1 text-lg font-semibold text-gray-900">Find a room</h2>
          </div>
          <div className="grid gap-4">
            <label className="grid gap-2">
              <span className="label">Room type</span>
              <select name="type" value={criteria.type} onChange={handleChange} className="field">
                <option value="">Any room type</option>
                {roomTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2">
              <span className="label">Guests</span>
              <input
                name="guests"
                type="number"
                min="1"
                max="8"
                value={criteria.guests}
                onChange={handleChange}
                className="field"
              />
            </label>

            <label className="grid gap-2">
              <span className="label">Max price per night</span>
              <input
                name="maxPrice"
                type="number"
                min="100"
                step="10"
                value={criteria.maxPrice}
                onChange={handleChange}
                className="field"
              />
            </label>
          </div>

          <button type="submit" className="btn-primary mt-6 w-full">
            Search rooms
          </button>
        </form>
      </div>
    </section>
  );
}
