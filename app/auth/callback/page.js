import { auth } from "@/app/_lib/auth";
import axios from "axios";
import { redirect } from "next/navigation";

const API_URL = process.env.GRANT_CREST_API_URL;

export default async function CallbackPage() {
  if (!API_URL) {
    throw new Error("GRAND_CREST_API_URL is not defined");
  }
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("Google authentication failed");
  }

  await axios.post(
    `${API_URL}/guests/google-login`,
    {
      email: session.user.email,
      fullName: session.user.name,
    },
    {
      withCredentials: true,
    },
  );

  redirect("/account");
}
