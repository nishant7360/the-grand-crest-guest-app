import { auth } from "@/app/_lib/auth";
import { getBookings, getGuest } from "@/app/_lib/data-service";
import ReservationList from "../../_components/ReservationList";

export const metadata = {
  title: "Reservations",
};

export default async function Page() {
  const session = await auth();
  const guest = await getGuest(session.user.email);
  const bookings = await getBookings(guest._id);

  return (
    <div className="px-4 sm:px-0">
      <p className="text-accent-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-medium mb-2">
        Guest area
      </p>
      <h2 className="font-light text-3xl sm:text-4xl text-primary-50 mb-2">
        Your <span className="italic text-accent-400">reservations.</span>
      </h2>
      <div className="w-16 h-px bg-accent-500 mt-4 mb-8" />

      {bookings.length === 0 ? (
        <p className="text-base sm:text-lg text-primary-300">
          You have no reservations yet. Check out our{" "}
          <a
            className="underline text-accent-500 hover:text-accent-400 transition-colors"
            href="/cabins"
          >
            luxury cabins &rarr;
          </a>
        </p>
      ) : (
        <ReservationList bookings={bookings} />
      )}
    </div>
  );
}
