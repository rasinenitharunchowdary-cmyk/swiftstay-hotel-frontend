export const initialBookingState = {
  items: [],
  editingBooking: null,
  message: null,
};

export function bookingReducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return {
        ...state,
        items: Array.isArray(action.payload) ? action.payload : [],
      };

    case "ADD_BOOKING":
      return {
        ...state,
        items: [action.payload, ...state.items],
        message: { type: "success", text: "Booking created successfully." },
      };

    case "START_EDIT":
      return {
        ...state,
        editingBooking: action.payload,
        message: null,
      };

    case "CANCEL_EDIT":
      return {
        ...state,
        editingBooking: null,
      };

    case "UPDATE_BOOKING":
      return {
        ...state,
        items: state.items.map((booking) =>
          booking.id === action.payload.id ? action.payload : booking,
        ),
        editingBooking: null,
        message: { type: "success", text: "Booking updated successfully." },
      };

    case "DELETE_BOOKING":
      return {
        ...state,
        items: state.items.filter((booking) => booking.id !== action.payload),
        message: { type: "success", text: "Booking deleted." },
      };

    case "SET_MESSAGE":
      return {
        ...state,
        message: action.payload,
      };

    case "CLEAR_MESSAGE":
      return {
        ...state,
        message: null,
      };

    default:
      return state;
  }
}
