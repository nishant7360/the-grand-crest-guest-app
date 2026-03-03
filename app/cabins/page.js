import { Suspense } from "react";
import CabinList from "../_components/CabinList";
import Spinner from "../_components/Spinner";
import Filter from "../_components/Filter";
import ReservationReminder from "../_components/ReservationReminder";

export const revalidate = 3600;

export const metadata = {
  title: "Cabins",
};

export default function Page({ searchParams }) {
  const filter = searchParams?.capacity ?? "all";

  return (
    <div>
      <div className="mb-10">
        <p className="text-accent-400 uppercase tracking-[0.3em] text-sm font-medium mb-3">
          The Grand Crest
        </p>
        <h1 className="text-4xl sm:text-5xl text-primary-50 font-light mb-6">
          Our Luxury <span className="italic text-accent-400">Cabins.</span>
        </h1>
        <div className="w-16 h-px bg-accent-500 mb-6" />
        <p className="text-primary-300 text-lg font-light max-w-2xl leading-relaxed">
          Cozy yet luxurious cabins, located right in the heart of the Italian
          Dolomites. Imagine waking up to beautiful mountain views, spending
          your days exploring the dark forests around, or just relaxing in your
          private hot tub under the stars. Enjoy nature&apos;s beauty in your
          own little home away from home. The perfect spot for a peaceful, calm
          vacation. Welcome to paradise.
        </p>
      </div>

      <div className="flex justify-end mb-8">
        <Filter />
      </div>

      <Suspense fallback={<Spinner />} key={filter}>
        <CabinList filter={filter} />
        <ReservationReminder />
      </Suspense>
    </div>
  );
}
