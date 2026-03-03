import Link from "next/link";

function LoginMessage() {
  return (
    <div className="flex items-center justify-center bg-primary-800 py-12 px-6 min-h-[200px] md:min-h-full">
      <p className="text-center text-lg sm:text-xl text-primary-300 leading-relaxed">
        Please{" "}
        <Link
          href="/api/auth/signin"
          className="underline text-accent-500 hover:text-accent-400 transition-colors"
        >
          login
        </Link>{" "}
        to reserve this cabin right now
      </p>
    </div>
  );
}

export default LoginMessage;
