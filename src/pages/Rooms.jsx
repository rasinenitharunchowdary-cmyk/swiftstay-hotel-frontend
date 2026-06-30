import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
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
    <div className="grid gap-8">
      <div className="glass-card p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="section-kicker">Rooms</p>
            <h2 className="mt-2 text-xl font-semibold text-gray-900">Browse available rooms</h2>
          </div>
          <button type="button" onClick={clearFilters} className="btn-secondary w-fit">
            Clear filters
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <label className="grid gap-2">
            <span className="label">Type</span>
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

          <div className="rounded-md border border-gray-200 bg-white shadow-sm p-4">
            <span className="label">Matches</span>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{filteredRooms.length}</p>
          </div>
        </div>
      </div>

      {filteredRooms.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <div className="glass-card p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900">No rooms match those filters</h3>
          <p className="mt-2 text-sm text-gray-600">
            Change or clear the filters to see more rooms.
          </p>
        </div>
      )}
    </div>
  );
}
