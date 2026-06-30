import { useEffect, useMemo, useState } from "react";
import PageWrapper from "../components/PageWrapper";
import { useAppContext } from "../context/AppContext";
import { rooms, roomTypes } from "../data/rooms";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function Profile() {
  const { profile, updateProfile, updatePreference } = useAppContext();
  const [bookings] = useLocalStorage("swiftstay-bookings", []);
  const [draft, setDraft] = useState({
    name: profile.name,
    phone: profile.phone,
    location: profile.location,
  });
  const [saved, setSaved] = useState(false);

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
          <div className="mb-8">
            <p className="section-kicker">Profile</p>
            <h1 className="section-title mt-2">Guest profile</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-700">
              Update guest details, room preferences, and saved booking information.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
            <aside className="glass-card p-5">
              <h2 className="text-lg font-semibold text-gray-900">{profile.name}</h2>
              <p className="mt-1 text-sm text-gray-700">{profile.role}</p>

              <dl className="mt-5 grid gap-3 text-sm">
                <div>
                  <dt className="font-medium text-gray-900">Email</dt>
                  <dd className="text-gray-700">{profile.email}</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-900">Stays</dt>
                  <dd className="text-gray-700">{profile.stays}</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-900">Points</dt>
                  <dd className="text-gray-700">{profile.points.toLocaleString()}</dd>
                </div>
              </dl>
            </aside>

            <div className="grid gap-8">
              <form onSubmit={handleProfileSave} className="glass-card p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Guest information</h2>
                  {saved && <span className="text-sm text-green-700">Saved</span>}
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-3">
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
                  Save profile
                </button>
              </form>

              <div className="grid gap-6 lg:grid-cols-2">
                <section className="glass-card p-5">
                  <h2 className="text-lg font-semibold text-gray-900">Stay settings</h2>

                  <div className="mt-5 grid gap-4">
                    <label className="grid gap-2">
                      <span className="label">Preferred room type</span>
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
                      ["newsletter", "Send curated offers"],
                      ["quietFloor", "Prefer quiet floor"],
                      ["airportTransfer", "Add airport transfer"],
                    ].map(([key, label]) => (
                      <label
                        key={key}
                        className="flex items-center justify-between gap-4 rounded-md border border-gray-200 bg-white shadow-sm px-4 py-3"
                      >
                        <span className="text-sm font-medium text-gray-900">{label}</span>
                        <input
                          type="checkbox"
                          checked={Boolean(profile.preferences[key])}
                          onChange={(event) => updatePreference(key, event.target.checked)}
                          className="h-5 w-5 accent-blue-600"
                        />
                      </label>
                    ))}
                  </div>
                </section>

                <section className="glass-card p-5">
                  <h2 className="text-lg font-semibold text-gray-900">Saved bookings</h2>

                  <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
                    <div className="rounded-md border border-gray-200 bg-white shadow-sm p-3">
                      <dt className="text-gray-600">Count</dt>
                      <dd className="mt-1 text-xl font-semibold text-gray-900">{summary.total}</dd>
                    </div>
                    <div className="rounded-md border border-gray-200 bg-white shadow-sm p-3">
                      <dt className="text-gray-600">Nights</dt>
                      <dd className="mt-1 text-xl font-semibold text-gray-900">{summary.nights}</dd>
                    </div>
                    <div className="rounded-md border border-gray-200 bg-white shadow-sm p-3">
                      <dt className="text-gray-600">Value</dt>
                      <dd className="mt-1 text-xl font-semibold text-gray-900">
                        ${summary.value.toLocaleString()}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 grid gap-3">
                    {upcomingBookings.length ? (
                      upcomingBookings.map((booking) => {
                        const room = rooms.find((item) => item.id === booking.roomId);
                        return (
                          <div key={booking.id} className="rounded-md border border-gray-200 bg-white shadow-sm p-3">
                            <p className="font-semibold text-gray-900">{room?.name || "Room"}</p>
                            <p className="mt-1 text-sm text-gray-700">
                              {booking.checkIn} to {booking.checkOut}
                            </p>
                          </div>
                        );
                      })
                    ) : (
                      <p className="rounded-md border border-gray-200 bg-white shadow-sm p-3 text-sm leading-6 text-gray-700">
                        No saved bookings yet. Create one on the Bookings page.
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
