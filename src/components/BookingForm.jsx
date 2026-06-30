import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { CalendarCheck, Check, X } from "lucide-react";

const createBlankBooking = (rooms) => ({
  guestName: "",
  email: "",
  roomId: rooms[0]?.id || "",
  checkIn: "",
  checkOut: "",
  guests: 1,
  notes: "",
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
  return Math.max(Math.ceil(diff / (1000 * 60 * 60 * 24)), 0);
};

export default function BookingForm({ rooms, editingBooking, onSubmit, onCancelEdit }) {
  const blankBooking = useMemo(() => createBlankBooking(rooms), [rooms]);
  const [form, setForm] = useState(blankBooking);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(editingBooking || blankBooking);
    setErrors({});
  }, [blankBooking, editingBooking]);

  const selectedRoom = rooms.find((room) => room.id === form.roomId);
  const estimatedNights = getNights(form.checkIn, form.checkOut);
  const estimatedTotal = selectedRoom ? estimatedNights * selectedRoom.price : 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: name === "guests" ? Number(value) : value,
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.guestName.trim()) nextErrors.guestName = "Guest name is required.";
    if (!emailPattern.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!form.roomId) nextErrors.roomId = "Select a room.";
    if (!form.checkIn) nextErrors.checkIn = "Check-in date is required.";
    if (!form.checkOut) nextErrors.checkOut = "Check-out date is required.";
    if (form.checkIn && form.checkOut && new Date(form.checkOut) <= new Date(form.checkIn)) {
      nextErrors.checkOut = "Check-out must be after check-in.";
    }
    if (!form.guests || Number(form.guests) < 1) nextErrors.guests = "Guests must be at least 1.";
    if (selectedRoom && Number(form.guests) > selectedRoom.guests) {
      nextErrors.guests = `${selectedRoom.name} allows up to ${selectedRoom.guests} guests.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;

    onSubmit({
      ...form,
      guests: Number(form.guests),
      total: estimatedTotal,
      nights: estimatedNights,
      createdAt: editingBooking?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    if (!editingBooking) {
      setForm(blankBooking);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-[1.75rem] p-5 sm:p-6">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="section-kicker">Booking desk</p>
          <h2 className="mt-2 text-2xl font-semibold text-ink dark:text-pearl">
            {editingBooking ? "Edit booking" : "Create booking"}
          </h2>
        </div>
        {editingBooking && (
          <button type="button" onClick={onCancelEdit} className="btn-secondary">
            <X size={17} /> Cancel edit
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="label">Guest name</span>
          <input
            name="guestName"
            value={form.guestName}
            onChange={handleChange}
            className="field"
            placeholder="Priya Sharma"
          />
          {errors.guestName && <span className="text-xs font-semibold text-clay">{errors.guestName}</span>}
        </label>

        <label className="grid gap-2">
          <span className="label">Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="field"
            placeholder="guest@example.com"
          />
          {errors.email && <span className="text-xs font-semibold text-clay">{errors.email}</span>}
        </label>

        <label className="grid gap-2 sm:col-span-2">
          <span className="label">Room</span>
          <select name="roomId" value={form.roomId} onChange={handleChange} className="field">
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} - ${room.price}/night - up to {room.guests} guests
              </option>
            ))}
          </select>
          {errors.roomId && <span className="text-xs font-semibold text-clay">{errors.roomId}</span>}
        </label>

        <label className="grid gap-2">
          <span className="label">Check-in</span>
          <input name="checkIn" type="date" value={form.checkIn} onChange={handleChange} className="field" />
          {errors.checkIn && <span className="text-xs font-semibold text-clay">{errors.checkIn}</span>}
        </label>

        <label className="grid gap-2">
          <span className="label">Check-out</span>
          <input name="checkOut" type="date" value={form.checkOut} onChange={handleChange} className="field" />
          {errors.checkOut && <span className="text-xs font-semibold text-clay">{errors.checkOut}</span>}
        </label>

        <label className="grid gap-2">
          <span className="label">Guests</span>
          <input
            name="guests"
            type="number"
            min="1"
            max="8"
            value={form.guests}
            onChange={handleChange}
            className="field"
          />
          {errors.guests && <span className="text-xs font-semibold text-clay">{errors.guests}</span>}
        </label>

        <div className="rounded-2xl border border-ink/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/10">
          <span className="label flex items-center gap-2">
            <CalendarCheck size={16} /> Estimated stay
          </span>
          <p className="mt-2 text-2xl font-semibold text-ink dark:text-pearl">
            {estimatedNights || 0} nights
          </p>
          <p className="text-sm text-ink/60 dark:text-pearl/60">
            {estimatedTotal ? `$${estimatedTotal.toLocaleString()} estimated total` : "Select dates to estimate"}
          </p>
        </div>

        <label className="grid gap-2 sm:col-span-2">
          <span className="label">Guest notes</span>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows="4"
            className="field resize-none"
            placeholder="Airport pickup, late check-in, dietary needs..."
          />
        </label>
      </div>

      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        type="submit"
        className="btn-primary mt-6 w-full"
      >
        <Check size={18} /> {editingBooking ? "Save changes" : "Add booking"}
      </motion.button>
    </form>
  );
}
