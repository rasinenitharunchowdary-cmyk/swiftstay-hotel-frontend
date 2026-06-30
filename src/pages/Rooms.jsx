import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { SlidersHorizontal, X } from "lucide-react";
import RoomCard from "../components/RoomCard";
import { rooms, roomTypes } from "../data/rooms";

export default function Rooms() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedType = searchParams.get("type") || "";
  const guests = searchParams.get("guests") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesType = selectedType ? room.type === selectedType : true;
      const matchesGuests = guests ? room.guests >= Number(guests) : true;
      const matchesPrice = maxPrice ? room.price <= Number(maxPrice) : true;

      return matchesType && matchesGuests && matchesPrice;
    });
  }, [guests, maxPrice, selectedType]);

  const updateParam = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }

    setSearchParams(nextParams);
  };

  const clearFilters = () => setSearchParams({});

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid gap-8">
      <div className="glass-card rounded-[1.75rem] p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="section-kicker">Rooms route</p>
            <h2 className="mt-2 text-2xl font-semibold text-ink dark:text-pearl">Browse room categories</h2>
          </div>
          <button type="button" onClick={clearFilters} className="btn-secondary w-fit">
            <X size={16} /> Clear filters
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <label className="grid gap-2">
            <span className="label flex items-center gap-2">
              <SlidersHorizontal size={16} /> Type
            </span>
            <select value={selectedType} onChange={(event) => updateParam("type", event.target.value)} className="field">
              <option value="">All types</option>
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
              type="number"
              min="1"
              value={guests}
              onChange={(event) => updateParam("guests", event.target.value)}
              className="field"
              placeholder="2"
            />
          </label>

          <label className="grid gap-2">
            <span className="label">Max price</span>
            <input
              type="number"
              min="100"
              value={maxPrice}
              onChange={(event) => updateParam("maxPrice", event.target.value)}
              className="field"
              placeholder="450"
            />
          </label>

          <div className="rounded-2xl border border-ink/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/10">
            <span className="label">Matches</span>
            <p className="mt-2 text-2xl font-bold text-ink dark:text-pearl">{filteredRooms.length}</p>
          </div>
        </div>
      </div>

      {filteredRooms.length ? (
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          animate="show"
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredRooms.map((room) => (
            <motion.div key={room.id} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
              <RoomCard room={room} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="glass-card rounded-[1.75rem] p-8 text-center">
          <h3 className="text-2xl font-semibold text-ink dark:text-pearl">No rooms match those filters</h3>
          <p className="mt-2 text-sm text-ink/60 dark:text-pearl/60">
            Adjust the URL-backed filters to find a room category.
          </p>
        </div>
      )}
    </motion.div>
  );
}
