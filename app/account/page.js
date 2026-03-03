import { auth } from "../_lib/auth";

export const metadata = {
  title: "Account",
};

export default async function Page() {
  const session = await auth();
  const firstName = session.user.name.split(" ").at(0);

  return (
    <div className="px-4 sm:px-0">
      <p className="text-accent-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-medium mb-2">
        Guest area
      </p>
      <h2 className="font-light text-3xl sm:text-4xl md:text-5xl text-primary-50 mb-2">
        Welcome back,{" "}
        <span className="italic text-accent-400">{firstName}.</span>
      </h2>
      <div className="w-16 h-px bg-accent-500 mt-4" />
    </div>
  );
}
