import SubmitButton from "@/app/_components/SubmitButton";
import { updateBooking } from "@/app/_lib/actions";
import { getBooking } from "@/app/_lib/data-service";

export default async function Page({ params }) {
  const { bookingid } = params;
  const booking = await getBooking(bookingid);
  const { numGuests, observations, cabinId } = booking;
  const { max_capacity } = cabinId;

  return (
    <div className="px-4 sm:px-0">
      <p className="text-accent-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-medium mb-2">
        Guest area
      </p>
      <h2 className="font-light text-3xl sm:text-4xl text-primary-50 mb-2">
        Edit your <span className="italic text-accent-400">reservation.</span>
      </h2>
      <div className="w-16 h-px bg-accent-500 mt-4 mb-8" />

      <form
        className="bg-primary-900 border border-primary-800 py-8 sm:py-10 px-6 sm:px-12 text-base sm:text-lg flex gap-6 flex-col"
        action={updateBooking}
      >
        <div className="space-y-2">
          <label
            className="text-primary-300 text-sm uppercase tracking-widest"
            htmlFor="numGuests"
          >
            How many guests?
          </label>
          <select
            name="numGuests"
            id="numGuests"
            defaultValue={numGuests}
            className="px-4 sm:px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
            required
          >
            <option value="">Select number of guests...</option>
            {Array.from({ length: max_capacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <input type="hidden" value={bookingid} name="bookingid" />

        <div className="space-y-2">
          <label
            className="text-primary-300 text-sm uppercase tracking-widest"
            htmlFor="observations"
          >
            Anything we should know?
          </label>
          <textarea
            name="observations"
            defaultValue={observations}
            rows={4}
            className="px-4 sm:px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
            placeholder="Any pets, allergies, special requirements, etc.?"
          />
        </div>

        <div className="flex justify-end items-center gap-4 pt-2 border-t border-primary-800">
          <SubmitButton pendingLabel="Updating...">
            Update reservation
          </SubmitButton>
        </div>
      </form>
    </div>
  );
}
