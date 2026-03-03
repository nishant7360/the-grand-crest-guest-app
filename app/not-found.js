import Link from "next/link";

function NotFound() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-[70vh] text-center px-4 overflow-hidden">
      {/* Decorative background number */}
      <span className="absolute text-[20rem] font-black text-primary-800/20 select-none leading-none pointer-events-none top-1/2 -translate-y-1/2">
        404
      </span>

      {/* Thin decorative line */}
      <div className="w-16 h-px bg-accent-500 mb-8" />

      {/* Main content */}
      <div className="relative z-10 space-y-6">
        <p className="text-accent-400 uppercase tracking-[0.3em] text-sm font-medium">
          Page not found
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl text-primary-50 font-light leading-tight">
          Lost in the <br />
          <span className="italic text-accent-400">wilderness?</span>
        </h1>

        <p className="text-primary-300 text-lg max-w-sm mx-auto font-light">
          The page you&apos;re looking for has wandered off the trail.
        </p>

        <div className="pt-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-600 text-primary-800 px-8 py-4 text-base font-semibold transition-all duration-300"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Back to home
          </Link>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="w-16 h-px bg-accent-500 mt-8" />
    </main>
  );
}

export default NotFound;
