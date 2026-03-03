import Image from "next/image";
import Link from "next/link";
import logo from "@/public/new-logo.png";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-4 z-10">
      {/* <Image src="/logo.png" height="60" width="60" alt="The Grand Crest" /> */}
      <Image
        src={logo}
        height="80"
        width="80"
        alt="The Wild Oasis logo"
        quality={100}
      />
      <span className="text-xl font-semibold text-primary-100">
        The Grand Crest
      </span>
    </Link>
  );
}

export default Logo;
