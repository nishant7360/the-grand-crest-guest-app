"use server";
import { revalidatePath } from "next/cache";
import { auth, signIn, signOut } from "./auth";
import { supabase } from "./supabase";
import { getBookings, getGuest } from "./data-service";
import { redirect } from "next/navigation";
import axios from "axios";
import { headers } from "next/headers";

const API_URL = process.env.GRANT_CREST_API_URL;

export async function signInAction() {
  await signIn("google", { redirectTo: "/auth/callback" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function updateProfile(formData) {
  try {
    const session = await auth();
    const regex = /^[A-Za-z0-9]{6,12}$/;

    if (!session) throw new Error("You must be logged in");
    const guest = await getGuest(session.user.email);

    const nationalID = String(formData.get("nationalID") || "").trim();
    const nationalityRaw = formData.get("nationality");

    if (!nationalityRaw) {
      throw new Error("Nationality is required");
    }

    const [nationality, countryFlag] = nationalityRaw.split("%");

    if (!regex.test(nationalID)) {
      throw new Error("Enter valid national ID");
    }

    if (!guest) {
      throw new Error("Invalid user session");
    }

    const updateData = {
      nationality,
      nationalID,
      countryFlag,
    };

    await axios.post(`${API_URL}/guests/updateInfo`, updateData, {
      headers: {
        "x-user-email": session.user.email,
      },
    });
    revalidatePath("/account/profile");
  } catch (error) {
    console.error(error);
    throw new Error("Guest could not be updated");
  }
}

export async function createBooking(bookingData, formData) {
  const session = await auth();
  const guest = await getGuest(session.user.email);
  if (!session) throw new Error("You must be logged in");

  const newBooking = {
    ...bookingData,
    guestId: guest._id,
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations"),
    extraPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed",
  };

  await axios.post(`${API_URL}/bookings`, newBooking);
  revalidatePath(`/cabins/${bookingData.cabinId}`);
  redirect("/cabins/thankyou");
}

export async function deleteBooking(bookingId) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  await axios.delete(`${API_URL}/guests/bookings/${bookingId}`, {
    headers: {
      "x-user-email": session.user.email,
    },
  });
  revalidatePath("/account/reservations");
}

export async function updateBooking(formData) {
  const bookingId = formData.get("bookingid");

  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const numGuests = Number(formData.get("numGuests"));
  const observations = formData.get("observations").slice(0, 1000);
  const updatedFields = { numGuests, observations };
  await axios.patch(`${API_URL}/guests/bookings/${bookingId}`, updatedFields, {
    headers: {
      "x-user-email": session.user.email,
    },
  });

  revalidatePath(`/account/reservations/edit/${bookingId}`);
  revalidatePath("/account/reservations");
  redirect("/account/reservations");
}
