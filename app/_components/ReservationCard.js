import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { format, formatDistance, isPast, isToday, parseISO } from "date-fns";
import DeleteReservation from "@/app/_components/DeleteReservation";
import Image from "next/image";
import Link from "next/link";

export const formatDistanceFromNow = (dateStr) =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
  }).replace("about ", "");

function ReservationCard({ booking, onDelete }) {
  const {
    _id,
    startDate,
    endDate,
    numNights,
    totalPrice,
    numGuests,
    createdAt,
  } = booking;
  const { name, image } = booking.cabinId;

  const isPastBooking = isPast(new Date(startDate));

  return (
    <div className="flex flex-col sm:flex-row bg-primary-900 border border-primary-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative h-48 sm:h-auto sm:w-36 flex-shrink-0">
        <Image
          src={image}
          alt={`Cabin ${name}`}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex-grow px-4 sm:px-6 py-4 flex flex-col gap-2">
        {/* Header */}
        <div className="flex items-start sm:items-center justify-between gap-2 flex-wrap">
          <h3 className="text-base sm:text-lg font-semibold text-primary-50">
            {numNights} nights in Cabin {name}
          </h3>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shrink-0
              ${isPastBooking ? "bg-yellow-800 text-yellow-200" : "bg-green-800 text-green-200"}`}
          >
            {isPastBooking ? "Past" : "Upcoming"}
          </span>
        </div>

        {/* Dates */}
        <p className="text-xs sm:text-sm text-primary-300">
          {format(new Date(startDate), "EEE, MMM dd yyyy")} (
          {isToday(new Date(startDate))
            ? "Today"
            : formatDistanceFromNow(startDate)}
          ) &mdash; {format(new Date(endDate), "EEE, MMM dd yyyy")}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-3 sm:gap-4 mt-auto pt-3 text-sm flex-wrap">
          <p className="text-base sm:text-lg font-semibold text-accent-400">
            ${totalPrice}
          </p>
          <span className="text-primary-500">•</span>
          <p className="text-primary-300">
            {numGuests} guest{numGuests > 1 && "s"}
          </p>
          <p className="sm:ml-auto text-xs text-primary-400 w-full sm:w-auto">
            Booked {format(new Date(createdAt), "MMM dd yyyy, p")}
          </p>
        </div>
      </div>

      {/* Actions */}
      {!isPastBooking && (
        <div className="flex sm:flex-col sm:w-24 border-t sm:border-t-0 sm:border-l border-primary-800">
          <Link
            href={`/account/reservations/edit/${_id}`}
            className="group flex flex-col items-center justify-center gap-1 flex-1 py-3 sm:py-0 text-xs font-bold uppercase text-primary-300 hover:bg-accent-600 hover:text-primary-900 transition-colors"
          >
            <PencilSquareIcon className="h-5 w-5 text-primary-500 group-hover:text-primary-900 transition-colors" />
            Edit
          </Link>
          <DeleteReservation bookingId={_id} onDelete={onDelete} />
        </div>
      )}
    </div>
  );
}

export default ReservationCard;
