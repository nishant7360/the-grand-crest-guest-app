import Cabin from "@/app/_components/Cabin";
import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import { Suspense } from "react";

export async function generateMetadata({ params }) {
  const { name } = await getCabin(params.cabinId);
  return { title: `Cabin ${name}` };
}

export async function generateStaticParams() {
  const cabins = await getCabins();
  const ids = cabins.map((cabin) => ({ cabinId: String(cabin.id) }));
  return ids;
}

export default async function Page({ params }) {
  const cabin = await getCabin(params.cabinId);

  return (
    <div className="max-w-6xl mx-auto mt-4 sm:mt-8 px-4 sm:px-0">
      <Cabin cabin={cabin} />

      <div className="mt-10 sm:mt-16">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-center mb-6 sm:mb-10 text-accent-400 leading-snug">
          Reserve <span className="italic">{cabin.name}</span> today.{" "}
          <span className="text-primary-300">Pay on arrival.</span>
        </h2>
        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>
      </div>
    </div>
  );
}
