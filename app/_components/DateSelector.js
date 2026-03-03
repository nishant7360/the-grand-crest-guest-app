"use client";

import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useReservation } from "./ReservationContext";
import {
  differenceInDays,
  isPast,
  isSameDay,
  isWithinInterval,
} from "date-fns";

function isAlreadyBooked(range, datesArr) {
  if (!range?.from || !range?.to) return false;
  return (
    range.from &&
    range.to &&
    datesArr.some((date) =>
      isWithinInterval(date, { start: range.from, end: range.to }),
    )
  );
}

function DateSelector({ settings, bookedDates, cabin }) {
  const { range, setRange, resetRange } = useReservation();

  const displayRange = isAlreadyBooked(range, bookedDates) ? {} : range;

  const { regular_price, discount } = cabin;

  //settings
  const { minBookingLength, maxBookingLength } = settings;
  const numNights =
    displayRange?.from && displayRange?.to
      ? Math.max(1, differenceInDays(displayRange.to, displayRange.from))
      : 0;
  const cabinPrice = numNights * (regular_price - discount);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* CALENDARS */}
      <div className="flex justify-center py-8 px-4">
        <div className="max-w-[640px] w-full">
          <DayPicker
            mode="range"
            onSelect={(range) => {
              if (range?.from && !range?.to) {
                // same day clicked twice → make a 1-day range
                setRange({ from: range.from, to: range.from });
              } else {
                setRange(range);
              }
            }}
            selected={displayRange}
            numberOfMonths={2}
            fromMonth={new Date()}
            fromDate={new Date()}
            toYear={new Date().getFullYear() + 5}
            captionLayout="dropdown"
            disabled={(curDate) =>
              isPast(curDate) ||
              bookedDates.some((date) => isSameDay(date, curDate))
            }
            classNames={{
              months: "flex flex-row justify-between gap-6",
              month: "m-0",
            }}
          />
        </div>
      </div>

      {/* DETAILS BAR */}
      <div className="mt-auto flex items-center justify-between px-8 bg-accent-500 text-primary-800 h-[72px]">
        <div className="flex items-baseline gap-6">
          <p className="flex items-baseline gap-2">
            {discount > 0 ? (
              <>
                <span className="text-2xl">${regular_price - discount}</span>
                <span className="line-through text-primary-700">
                  ${regular_price}
                </span>
              </>
            ) : (
              <span className="text-2xl">${regular_price}</span>
            )}
            <span>/night</span>
          </p>

          {numNights ? (
            <>
              <p className="bg-accent-600 px-3 py-1 text-xl">× {numNights}</p>
              <p>
                <span className="uppercase font-bold">Total</span>{" "}
                <span className="text-2xl font-semibold">${cabinPrice}</span>
              </p>
            </>
          ) : null}
        </div>

        {(range?.from || range?.to) && (
          <button
            className="border border-primary-800 px-4 py-2 font-semibold"
            onClick={resetRange}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

export default DateSelector;
