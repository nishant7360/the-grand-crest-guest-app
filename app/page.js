import Image from "next/image";
import Link from "next/link";
import bgImage from "@/public/bg.jpg";

export default function Page() {
  return (
    <main className="mt-24">
      <Image
        src={bgImage}
        alt="Mountains and forests with two cabins"
        quality={100}
        fill
        className="object-cover object-top"
        placeholder="blur"
      />

      <div className="relative z-10 text-center px-4 mt-[11rem] sm:mt-32 md:mt-40">
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-primary-50 mb-6 sm:mb-8 md:mb-10 tracking-tight font-normal">
          Welcome to paradise.
        </h1>
        <Link
          href="/cabins"
          className="bg-accent-500 px-5 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 text-primary-800 text-base sm:text-lg font-semibold hover:bg-accent-600 transition-all inline-block"
        >
          Explore luxury cabins
        </Link>
      </div>
    </main>
  );
}
