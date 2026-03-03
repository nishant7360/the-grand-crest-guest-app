import { UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

function CabinCard({ cabin }) {
  const { _id, name, max_capacity, regular_price, discount, image } = cabin;

  return (
    <div className="flex flex-col sm:flex-row border border-primary-800 hover:border-accent-500 transition-all duration-300 group">
      <div className="relative w-full sm:w-2/5 min-h-[200px] sm:min-h-[240px]">
        <Image
          src={image}
          alt={`Cabin ${name}`}
          fill
          className="object-cover sm:border-r border-b sm:border-b-0 border-primary-800 group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="flex flex-col justify-between flex-1">
        <div className="pt-5 pb-4 px-5 sm:px-7 bg-primary-950">
          <p className="text-primary-400 uppercase tracking-[0.2em] text-xs mb-1">
            Cabin
          </p>
          <h3 className="text-accent-500 font-light text-xl sm:text-2xl mb-4">
            {name}
          </h3>

          <div className="w-8 h-px bg-accent-500 mb-4" />

          <div className="flex gap-3 items-center mb-4">
            <UsersIcon className="h-4 w-4 text-primary-400 shrink-0" />
            <p className="text-sm text-primary-300">
              Up to{" "}
              <span className="font-semibold text-primary-100">
                {max_capacity}
              </span>{" "}
              guests
            </p>
          </div>

          <p className="flex gap-2 justify-end items-baseline flex-wrap">
            {discount > 0 ? (
              <>
                <span className="text-2xl sm:text-3xl font-light text-primary-50">
                  ${regular_price - discount}
                </span>
                <span className="line-through text-sm text-primary-600">
                  ${regular_price}
                </span>
              </>
            ) : (
              <span className="text-2xl sm:text-3xl font-light text-primary-50">
                ${regular_price}
              </span>
            )}
            <span className="text-primary-400 text-sm">/ night</span>
          </p>
        </div>

        <div className="bg-primary-950 border-t border-primary-800 text-right">
          <Link
            href={`/cabins/${_id}`}
            className="border-l border-primary-800 py-3 sm:py-4 px-4 sm:px-6 inline-block hover:bg-accent-600 transition-all duration-300 hover:text-primary-900 text-xs sm:text-sm uppercase tracking-widest"
          >
            Details & reservation &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CabinCard;
