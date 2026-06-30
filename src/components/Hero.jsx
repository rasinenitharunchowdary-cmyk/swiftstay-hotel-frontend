import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Search, Sparkles, Users, WalletCards } from "lucide-react";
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
    <section className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(23,32,27,0.92), rgba(23,32,27,0.64), rgba(23,32,27,0.18)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2200&q=80')",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-linen to-transparent dark:from-ink" />

      <div className="container-page grid min-h-[calc(100vh-5rem)] items-center gap-10 py-16 lg:grid-cols-[1fr_0.78fr]">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-pearl backdrop-blur"
          >
            <Sparkles size={16} className="text-champagne" />
            Curated stays, managed beautifully
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55 }}
            className="text-5xl font-semibold leading-[1.03] tracking-normal text-pearl sm:text-6xl lg:text-7xl"
          >
            SwiftStay
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-pearl/80 sm:text-xl"
          >
            Discover premium rooms, manage guest bookings, and coordinate luxury services
            through one responsive hotel experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => navigate("/bookings")}
              className="btn-primary bg-champagne text-ink hover:bg-pearl"
            >
              Manage bookings <ArrowRight size={18} />
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => navigate("/services/rooms")}
              className="btn-secondary border-white/25 bg-white/10 text-pearl hover:text-champagne dark:bg-white/10"
            >
              View rooms
            </motion.button>
          </motion.div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.45 }}
          onSubmit={handleSubmit}
          className="glass-card rounded-[2rem] p-5 sm:p-6"
        >
          <div className="mb-6">
            <p className="section-kicker">Search availability</p>
            <h2 className="mt-2 text-2xl font-semibold text-ink dark:text-pearl">
              Match a room to your stay
            </h2>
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
              <span className="label flex items-center gap-2">
                <Users size={16} /> Guests
              </span>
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
              <span className="label flex items-center gap-2">
                <WalletCards size={16} /> Max price per night
              </span>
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

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="btn-primary mt-6 w-full"
          >
            <Search size={18} /> Search rooms
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
