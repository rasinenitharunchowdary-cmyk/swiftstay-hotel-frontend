import { useEffect, useMemo, useReducer } from "react";
import BookingForm from "../components/BookingForm";
import BookingList from "../components/BookingList";
import PageWrapper from "../components/PageWrapper";
import { rooms } from "../data/rooms";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { bookingReducer, initialBookingState } from "../reducers/bookingReducer";

const createId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `booking-${Date.now()}`;
};

export default function Bookings() {
  const [storedBookings, setStoredBookings] = useLocalStorage("swiftstay-bookings", []);
  const [state, dispatch] = useReducer(bookingReducer, {
    ...initialBookingState,
    items: storedBookings,
  });

  useEffect(() => {
    setStoredBookings(state.items);
  }, [setStoredBookings, state.items]);

  useEffect(() => {
    if (!state.message) return undefined;

    const timer = window.setTimeout(() => {
      dispatch({ type: "CLEAR_MESSAGE" });
    }, 3200);

    return () => window.clearTimeout(timer);
  }, [state.message]);

  const summary = useMemo(() => {
    return state.items.reduce(
      (current, booking) => ({
        bookings: current.bookings + 1,
        nights: current.nights + (booking.nights || 0),
        revenue: current.revenue + (booking.total || 0),
      }),
      { bookings: 0, nights: 0, revenue: 0 },
    );
  }, [state.items]);

  const handleSubmit = (booking) => {
    if (state.editingBooking) {
      dispatch({
        type: "UPDATE_BOOKING",
        payload: {
          ...booking,
          id: state.editingBooking.id,
        },
      });
      return;
    }

    dispatch({
      type: "ADD_BOOKING",
      payload: {
        ...booking,
        id: createId(),
      },
    });
  };

  return (
    <PageWrapper>
      <section className="section-padding">
        <div className="container-page">
          <div className="mb-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="section-kicker">Bookings</p>
              <h1 className="section-title mt-3">Reservation desk</h1>
              <p className="mt-5 text-base leading-8 text-gray-600">
                Add, edit, and remove room reservations. Saved bookings stay on this device.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="glass-card p-5">
                <p className="text-3xl font-semibold text-gray-900">{summary.bookings}</p>
                <p className="text-sm text-gray-600">Bookings</p>
              </div>
              <div className="glass-card p-5">
                <p className="text-3xl font-semibold text-gray-900">{summary.nights}</p>
                <p className="text-sm text-gray-600">Total nights</p>
              </div>
              <div className="glass-card p-5">
                <p className="text-3xl font-semibold text-gray-900">
                  ${summary.revenue.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600">Revenue</p>
              </div>
            </div>
          </div>

          {state.message && (
            <div
              className={`mb-6 border px-4 py-3 text-sm font-medium ${
                state.message.type === "success"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {state.message.text}
            </div>
          )}

          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
            <BookingForm
              rooms={rooms}
              editingBooking={state.editingBooking}
              onSubmit={handleSubmit}
              onCancelEdit={() => dispatch({ type: "CANCEL_EDIT" })}
            />
            <BookingList
              bookings={state.items}
              rooms={rooms}
              onEdit={(booking) => dispatch({ type: "START_EDIT", payload: booking })}
              onDelete={(id) => dispatch({ type: "DELETE_BOOKING", payload: id })}
            />
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
