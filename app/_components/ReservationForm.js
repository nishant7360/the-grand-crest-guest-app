"use client";

import { differenceInDays } from "date-fns";
import { useReservation } from "./ReservationContext";
import { createBooking } from "../_lib/actions";
import SubmitButton from "./SubmitButton";

function ReservationForm({ cabin, user }) {
  const { range, resetRange } = useReservation();
  const { max_capacity, regular_price, discount, _id } = cabin;

  const startDate = range?.from;
  const endDate = range?.to ?? range?.from;

  const numNights =
    startDate && endDate
      ? Math.max(1, differenceInDays(endDate, startDate))
      : 0;
  const cabinPrice = numNights * (regular_price - discount);

  const bookingData =
    startDate && endDate
      ? { startDate, endDate, numNights, cabinPrice, cabinId: _id }
      : null;

  const createBookingWithData = createBooking.bind(null, bookingData);

  return (
    <div className="scale-100 md:scale-[1.01]">
      <div className="bg-primary-800 text-primary-300 px-6 sm:px-10 md:px-16 py-2 flex justify-between items-center gap-4 flex-wrap">
        <p>Logged in as</p>
        <div className="flex gap-3 items-center">
          <img
            referrerPolicy="no-referrer"
            className="h-8 rounded-full shrink-0"
            src={user.image}
            alt={user.name}
          />
          <p className="text-sm sm:text-base truncate max-w-[150px] sm:max-w-none">
            {user.name}
          </p>
        </div>
      </div>

      <form
        action={async (formData) => {
          await createBookingWithData(formData);
          resetRange();
        }}
        className="bg-primary-900 py-6 sm:py-8 md:py-10 px-6 sm:px-10 md:px-16 text-base sm:text-lg flex gap-5 flex-col"
      >
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            className="px-4 sm:px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="" key="">
              Select number of guests...
            </option>
            {Array.from({ length: max_capacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know about your stay?
          </label>
          <textarea
            name="observations"
            id="observations"
            className="px-4 sm:px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            placeholder="Any pets, allergies, special requirements, etc.?"
          />
        </div>

        <div className="flex justify-end items-center gap-4 sm:gap-6 flex-wrap">
          {!(startDate && endDate) ? (
            <p className="text-primary-300 text-sm sm:text-base">
              Start by selecting dates
            </p>
          ) : (
            <SubmitButton pendingLabel="Reserving...">Reserve now</SubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}

export default ReservationForm;
