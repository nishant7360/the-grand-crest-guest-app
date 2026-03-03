import { eachDayOfInterval } from "date-fns";
import { supabase } from "./supabase";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import axios from "axios";
import { auth } from "./auth";

const API_URL = process.env.GRANT_CREST_API_URL;

export async function getCabin(id) {
  try {
    const { data } = await axios.get(`${API_URL}/cabins/${id}`);
    return data.data.cabin;
  } catch (error) {
    if (error) {
      console.error(error);
      notFound();
    }
  }
}

export async function getCabinPrice(id) {
  try {
    const { data } = await axios.get(`${API_URL}/cabins/${id}`);
    return data.data.cabin;
  } catch (error) {
    console.error(error);
  }
}

export const getCabins = async function () {
  try {
    const { data } = await axios.get(`${API_URL}/cabins`);
    return data.data.cabins;
  } catch (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded");
  }
};

// Guests are uniquely identified by their email address
export async function getGuest(email) {
  try {
    const { data } = await axios.post(
      `${API_URL}/guests/lookup`,
      { email },
      { withCredentials: true },
    );
    return data.data.guest;
  } catch (error) {
    console.log(error);
    throw new Error(error.message);
  }
}

export async function getBooking(id) {
  try {
    const { data } = await axios.get(`${API_URL}/bookings/${id}`);
    return data.data.booking;
  } catch (error) {
    console.error(error);
    throw new Error("Booking could not get loaded");
  }
}

export async function getBookings(guestId) {
  try {
    const { data } = await axios.post(`${API_URL}/guests/getBookings`, {
      guestId,
    });
    return data.data.bookings;
  } catch (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }
}

export async function getBookedDatesByCabinId(cabinId) {
  // Today at UTC 00:00
  let today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  try {
    const { data } = await axios.get(`${API_URL}/bookings`, {
      params: {
        filter: JSON.stringify({
          field: "cabinId",
          value: cabinId,
          method: "eq",
        }),
      },
    });

    const bookings = data.data.bookings;
    // startDate >= today OR status === "checked-in"
    const filteredBookings = bookings.filter(
      (booking) =>
        new Date(booking.startDate) >= today || booking.status === "checked-in",
    );

    // Expand bookings into individual booked dates
    const bookedDates = filteredBookings
      .map((booking) =>
        eachDayOfInterval({
          start: new Date(booking.startDate),
          end: new Date(booking.endDate),
        }),
      )
      .flat();

    return bookedDates;
  } catch (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }
}
export async function getSettings() {
  try {
    const { data } = await axios.get(`${API_URL}/settings`);
    return data.data.settings;
  } catch (error) {
    console.error(error);
    throw new Error("Settings could not be loaded");
  }
}

export async function getCountries() {
  try {
    const res = await fetch(
      "https://restcountries.com/v2/all?fields=name,flag",
    );
    const countries = await res.json();
    return countries;
  } catch {
    throw new Error("Could not fetch countries");
  }
}

/////////////
// CREATE

export async function createGuest(newGuest) {
  try {
    const { data } = await axios.post(`${API_URL}/guests/signin`);
    return data.data.newGuest;
  } catch (error) {
    console.error(error);
    throw new Error("Guest could not be created");
  }
}

export async function googleBackendLogin({ email, fullName }) {
  const res = await fetch(`${API_URL}/guests/google-login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, fullName }),
  });

  if (!res.ok) throw new Error("Google backend login failed");

  return res.json();
}

export async function createBooking(newBooking) {
  const { data, error } = await supabase
    .from("Bookings")
    .insert([newBooking])
    // So that the newly created object gets returned!
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be created");
  }

  return data;
}

export async function updateBooking(id, updatedFields) {
  const { data, error } = await supabase
    .from("Bookings")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  return data;
}

/////////////
// DELETE

export async function deleteBooking(id) {
  const { data, error } = await supabase.from("Bookings").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  return data;
}
