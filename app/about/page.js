import about1 from "@/public/about-1.jpg";
import about2 from "@/public/about-2.jpg";
import Image from "next/image";
import Link from "next/link";
import { getCabins } from "../_lib/data-service";

export const revalidate = 84400;

export const metadata = {
  title: "About",
};

export default async function Page() {
  const cabins = await getCabins();

  return (
    <div className="flex flex-col gap-20 lg:grid lg:grid-cols-5 lg:gap-x-24 lg:gap-y-32 text-base sm:text-lg items-center px-4 sm:px-0">
      <div className="lg:col-span-3">
        <p className="text-accent-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-medium mb-3">
          Our story
        </p>

        <h1 className="text-3xl sm:text-5xl font-light text-primary-50 mb-2 leading-tight">
          Welcome to{" "}
          <span className="italic text-accent-400">The Grand Crest.</span>
        </h1>

        <div className="w-16 h-px bg-accent-500 my-6 sm:my-8" />

        <div className="space-y-6 text-primary-300 font-light leading-relaxed">
          <p>
            Where nature&apos;s beauty and comfortable living blend seamlessly.
            Hidden away in the heart of the Italian Dolomites, this is your
            paradise away from home. But it&apos;s not just about the luxury
            cabins. It&apos;s about the experience of reconnecting with nature
            and enjoying simple pleasures with family.
          </p>

          <p>
            Our {cabins.length} luxury cabins provide a cozy base, but the real
            freedom and peace you&apos;ll find in the surrounding mountains.
            Wander through lush forests, breathe in the fresh air, and watch the
            stars twinkle above from the warmth of a campfire or your hot tub.
          </p>

          <p>
            This is where memorable moments are made, surrounded by
            nature&apos;s splendor. It&apos;s a place to slow down, relax, and
            feel the joy of being together in a beautiful setting.
          </p>
        </div>
      </div>

      <div className="lg:col-span-2 w-full">
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <Image
            src={about1}
            alt="Family sitting around a fire pit in front of cabin"
            placeholder="blur"
            quality={80}
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      <div className="lg:col-span-2 w-full lg:order-none order-last">
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <Image
            src={about2}
            alt="Family that manages The Grand Crest"
            placeholder="blur"
            quality={80}
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      <div className="lg:col-span-3">
        <p className="text-accent-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-medium mb-3">
          Our legacy
        </p>

        <h1 className="text-3xl sm:text-5xl font-light text-primary-50 mb-2 leading-tight">
          Family-run <span className="italic text-accent-400">since 1962.</span>
        </h1>

        <div className="w-16 h-px bg-accent-500 my-6 sm:my-8" />

        <div className="space-y-6 text-primary-300 font-light leading-relaxed">
          <p>
            Since 1962, The Grand Crest has been a cherished family-run retreat.
            Started by our grandparents, this haven has been nurtured with love
            and care, passing down through our family as a testament to our
            dedication to creating a warm, welcoming environment.
          </p>

          <p>
            Over the years, we&apos;ve maintained the essence of The Grand
            Crest, blending the timeless beauty of the mountains with the
            personal touch only a family business can offer. Here, you&apos;re
            not just a guest; you&apos;re part of our extended family.
          </p>

          <div>
            <Link
              href="/cabins"
              className="group inline-flex items-center gap-3 mt-4 bg-accent-500 px-6 sm:px-8 py-4 sm:py-5 text-primary-800 text-base sm:text-lg font-semibold hover:bg-accent-600 transition-all duration-300"
            >
              Explore our luxury cabins
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &#8594;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
