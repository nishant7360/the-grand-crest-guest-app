import SignInButton from "../_components/SignInButton";

export const metadata = {
  title: "Login",
};

export default function Page() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-[70vh] text-center px-4 overflow-hidden">
      {/* Ghost background text */}
      <span className="absolute text-[20rem] font-black text-primary-800/20 select-none leading-none pointer-events-none top-1/2 -translate-y-1/2">
        ✦
      </span>

      {/* Top accent line */}
      <div className="w-16 h-px bg-accent-500 mb-8" />

      <div className="relative z-10 space-y-6">
        <h2 className="text-4xl sm:text-5xl md:text-6xl text-primary-50 font-light leading-tight">
          Sign in
        </h2>

        <div className="pt-4">
          <SignInButton />
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="w-16 h-px bg-accent-500 mt-8" />
    </main>
  );
}
