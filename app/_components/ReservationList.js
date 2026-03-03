"use client";

import { useOptimistic } from "react";
import { deleteBooking } from "../_lib/actions";
import ReservationCard from "./ReservationCard";

function ReservationList({ bookings }) {
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    (currBookings, bookingId) => {
      currBookings.filter((booking) => booking.id !== bookingId);
    },
  );

  async function handleDelete(bookingId) {
    optimisticDelete(bookingId);
    await deleteBooking(bookingId);
  }

  return (
    <ul className="space-y-4 sm:space-y-5">
      {optimisticBookings?.map((booking, i) => (
        <li
          key={booking._id}
          className="opacity-0 animate-fadeIn"
          style={{
            animationDelay: `${i * 80}ms`,
            animationFillMode: "forwards",
          }}
        >
          <ReservationCard booking={booking} onDelete={handleDelete} />
        </li>
      ))}
    </ul>
  );
}

export default ReservationList;
