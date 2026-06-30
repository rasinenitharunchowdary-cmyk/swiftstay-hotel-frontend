import { useEffect, useMemo, useReducer } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, ClipboardList } from "lucide-react";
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
              <h1 className="section-title mt-3">LocalStorage CRUD booking desk</h1>
              <p className="mt-5 text-base leading-8 text-ink/70 dark:text-pearl/70">
                Add, view, edit, and delete reservations with reducer-managed state, validation,
                conditional messages, and persistent localStorage data.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="glass-card rounded-[1.5rem] p-5">
                <ClipboardList className="text-emerald dark:text-champagne" size={24} />
                <p className="mt-4 text-3xl font-bold text-ink dark:text-pearl">{summary.bookings}</p>
                <p className="text-sm text-ink/60 dark:text-pearl/60">Bookings</p>
              </div>
              <div className="glass-card rounded-[1.5rem] p-5">
                <CheckCircle2 className="text-emerald dark:text-champagne" size={24} />
                <p className="mt-4 text-3xl font-bold text-ink dark:text-pearl">{summary.nights}</p>
                <p className="text-sm text-ink/60 dark:text-pearl/60">Total nights</p>
              </div>
              <div className="glass-card rounded-[1.5rem] p-5">
                <AlertCircle className="text-clay" size={24} />
                <p className="mt-4 text-3xl font-bold text-ink dark:text-pearl">
                  ${summary.revenue.toLocaleString()}
                </p>
                <p className="text-sm text-ink/60 dark:text-pearl/60">Revenue</p>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {state.message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mb-6 rounded-2xl border px-4 py-3 text-sm font-semibold ${
                  state.message.type === "success"
                    ? "border-emerald/25 bg-emerald/10 text-emerald dark:border-champagne/25 dark:bg-champagne/20 dark:text-champagne"
                    : "border-clay/25 bg-clay/10 text-clay"
                }`}
              >
                {state.message.text}
              </motion.div>
            )}
          </AnimatePresence>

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
