import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Bell, BedDouble, Moon, Save, Sparkles, Sun, UserRound } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import { useAppContext } from "../context/AppContext";
import { rooms, roomTypes } from "../data/rooms";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function Profile() {
  const { profile, updateProfile, updatePreference, toggleTheme } = useAppContext();
  const [bookings] = useLocalStorage("swiftstay-bookings", []);
  const [draft, setDraft] = useState({
    name: profile.name,
    phone: profile.phone,
    location: profile.location,
  });
  const [saved, setSaved] = useState(false);
  const isDark = profile.preferences.theme === "dark";

  useEffect(() => {
    setDraft({
      name: profile.name,
      phone: profile.phone,
      location: profile.location,
    });
  }, [profile.location, profile.name, profile.phone]);

  const summary = useMemo(() => {
    return bookings.reduce(
      (current, booking) => ({
        total: current.total + 1,
        nights: current.nights + (booking.nights || 0),
        value: current.value + (booking.total || 0),
      }),
      { total: 0, nights: 0, value: 0 },
    );
  }, [bookings]);

  const upcomingBookings = bookings.slice(0, 3);

  const handleDraftChange = (event) => {
    const { name, value } = event.target;
    setDraft((currentDraft) => ({
      ...currentDraft,
      [name]: value,
    }));
  };

  const handleProfileSave = (event) => {
    event.preventDefault();
    updateProfile(draft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  };

  return (
    <PageWrapper>
      <section className="section-padding">
        <div className="container-page">
          <div className="mb-10">
            <p className="section-kicker">Profile</p>
            <h1 className="section-title mt-3">Context-powered guest profile</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-ink/70 dark:text-pearl/70">
              Profile data, preferences, and the dark/light UI setting are managed through Context API
              and persisted with the custom localStorage hook.
            </p>
          </div>

          <div className="grid gap-8 xl:grid-cols-[0.85fr_1.15fr]">
            <aside className="glass-card overflow-hidden rounded-[2rem]">
              <div className="relative h-56">
                <img
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
                  alt="SwiftStay guest lounge"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <div className="absolute bottom-5 left-5 flex items-center gap-4 text-pearl">
                  <div className="grid h-16 w-16 place-items-center rounded-3xl bg-champagne text-ink">
                    <UserRound size={30} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-champagne">
                      {profile.role}
                    </p>
                    <h2 className="text-2xl font-semibold">{profile.name}</h2>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid gap-4">
                  <div className="rounded-2xl bg-white/60 p-4 dark:bg-white/10">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                      Email
                    </span>
                    <p className="mt-1 font-semibold text-ink dark:text-pearl">{profile.email}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white/60 p-4 dark:bg-white/10">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                        Stays
                      </span>
                      <p className="mt-1 text-2xl font-bold text-ink dark:text-pearl">{profile.stays}</p>
                    </div>
                    <div className="rounded-2xl bg-white/60 p-4 dark:bg-white/10">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                        Points
                      </span>
                      <p className="mt-1 text-2xl font-bold text-ink dark:text-pearl">
                        {profile.points.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="grid gap-8">
              <form onSubmit={handleProfileSave} className="glass-card rounded-[1.75rem] p-5 sm:p-6">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="section-kicker">Account details</p>
                    <h2 className="mt-2 text-2xl font-semibold text-ink dark:text-pearl">Guest information</h2>
                  </div>
                  {saved && (
                    <motion.span
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-full bg-emerald/10 px-4 py-2 text-sm font-semibold text-emerald dark:bg-champagne/20 dark:text-champagne"
                    >
                      Saved
                    </motion.span>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <label className="grid gap-2">
                    <span className="label">Name</span>
                    <input name="name" value={draft.name} onChange={handleDraftChange} className="field" />
                  </label>
                  <label className="grid gap-2">
                    <span className="label">Phone</span>
                    <input name="phone" value={draft.phone} onChange={handleDraftChange} className="field" />
                  </label>
                  <label className="grid gap-2">
                    <span className="label">Location</span>
                    <input name="location" value={draft.location} onChange={handleDraftChange} className="field" />
                  </label>
                </div>

                <button type="submit" className="btn-primary mt-6">
                  <Save size={18} /> Save profile
                </button>
              </form>

              <div className="grid gap-6 lg:grid-cols-2">
                <section className="glass-card rounded-[1.75rem] p-5 sm:p-6">
                  <p className="section-kicker">Preferences</p>
                  <h2 className="mt-2 text-2xl font-semibold text-ink dark:text-pearl">Stay settings</h2>

                  <div className="mt-6 grid gap-4">
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white/60 px-4 py-4 text-left dark:border-white/10 dark:bg-white/10"
                    >
                      <span className="flex items-center gap-3 font-semibold text-ink dark:text-pearl">
                        {isDark ? <Moon size={18} /> : <Sun size={18} />} {isDark ? "Dark mode" : "Light mode"}
                      </span>
                      <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-pearl dark:bg-champagne dark:text-ink">
                        Toggle
                      </span>
                    </button>

                    <label className="grid gap-2">
                      <span className="label flex items-center gap-2">
                        <BedDouble size={16} /> Preferred room type
                      </span>
                      <select
                        value={profile.preferences.preferredRoom}
                        onChange={(event) => updatePreference("preferredRoom", event.target.value)}
                        className="field"
                      >
                        {roomTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </label>

                    {[
                      ["newsletter", "Send curated offers", Bell],
                      ["quietFloor", "Prefer quiet floor", Sparkles],
                      ["airportTransfer", "Add airport transfer", Sparkles],
                    ].map(([key, label, Icon]) => (
                      <label
                        key={key}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white/60 px-4 py-4 dark:border-white/10 dark:bg-white/10"
                      >
                        <span className="flex items-center gap-3 font-semibold text-ink dark:text-pearl">
                          <Icon size={18} /> {label}
                        </span>
                        <input
                          type="checkbox"
                          checked={Boolean(profile.preferences[key])}
                          onChange={(event) => updatePreference(key, event.target.checked)}
                          className="h-5 w-5 accent-emerald"
                        />
                      </label>
                    ))}
                  </div>
                </section>

                <section className="glass-card rounded-[1.75rem] p-5 sm:p-6">
                  <p className="section-kicker">Booking summary</p>
                  <h2 className="mt-2 text-2xl font-semibold text-ink dark:text-pearl">Local bookings</h2>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-white/60 p-4 dark:bg-white/10">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                        Count
                      </span>
                      <p className="mt-2 text-2xl font-bold text-ink dark:text-pearl">{summary.total}</p>
                    </div>
                    <div className="rounded-2xl bg-white/60 p-4 dark:bg-white/10">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                        Nights
                      </span>
                      <p className="mt-2 text-2xl font-bold text-ink dark:text-pearl">{summary.nights}</p>
                    </div>
                    <div className="rounded-2xl bg-white/60 p-4 dark:bg-white/10">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                        Value
                      </span>
                      <p className="mt-2 text-2xl font-bold text-ink dark:text-pearl">
                        ${summary.value.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3">
                    {upcomingBookings.length ? (
                      upcomingBookings.map((booking) => {
                        const room = rooms.find((item) => item.id === booking.roomId);
                        return (
                          <div key={booking.id} className="rounded-2xl border border-ink/10 bg-white/60 p-4 dark:border-white/10 dark:bg-white/10">
                            <p className="font-semibold text-ink dark:text-pearl">{room?.name || "Room"}</p>
                            <p className="mt-1 text-sm text-ink/60 dark:text-pearl/60">
                              {booking.checkIn} to {booking.checkOut}
                            </p>
                          </div>
                        );
                      })
                    ) : (
                      <p className="rounded-2xl border border-ink/10 bg-white/60 p-4 text-sm leading-6 text-ink/60 dark:border-white/10 dark:bg-white/10 dark:text-pearl/60">
                        No saved bookings yet. Create one on the Bookings page to populate this summary.
                      </p>
                    )}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
