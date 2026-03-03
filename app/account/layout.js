import { auth } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import SideNavigation from "../_components/SideNavigation";

export default async function LayoutRouter({ children }) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col md:grid md:grid-cols-[16rem_1fr] h-full gap-6 md:gap-12">
      <SideNavigation />
      <div className="py-1">{children}</div>
    </div>
  );
}
