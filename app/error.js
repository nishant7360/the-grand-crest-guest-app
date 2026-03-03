"use client";

export default function Error({ error, reset }) {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-[70vh] text-center px-4 overflow-hidden">
      {/* Ghost background text */}
      <span className="absolute text-[20rem] font-black text-primary-800/20 select-none leading-none pointer-events-none top-1/2 -translate-y-1/2">
        !
      </span>

      {/* Top accent line */}
      <div className="w-16 h-px bg-accent-500 mb-8" />

      <div className="relative z-10 space-y-6">
        <p className="text-accent-400 uppercase tracking-[0.3em] text-sm font-medium">
          Unexpected error
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl text-primary-50 font-light leading-tight">
          Something went <br />
          <span className="italic text-accent-400">wrong.</span>
        </h1>

        <p className="text-primary-300 text-lg max-w-sm mx-auto font-light">
          {error.message}
        </p>

        <div className="pt-4">
          <button
            className="group inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-600 text-primary-800 px-8 py-4 text-base font-semibold transition-all duration-300"
            onClick={reset}
          >
            <span className="transition-transform duration-300 group-hover:rotate-180 inline-block">
              ↻
            </span>
            Try again
          </button>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="w-16 h-px bg-accent-500 mt-8" />
    </main>
  );
}
