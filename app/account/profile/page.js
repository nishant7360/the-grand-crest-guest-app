import SelectCountry from "@/app/_components/SelectCountry";
import UpdateProfileForm from "@/app/_components/UpdateProfileForm";
import { auth } from "@/app/_lib/auth";
import { getGuest } from "@/app/_lib/data-service";

export const metadata = {
  title: "Update profile",
};

export default async function Page() {
  const session = await auth();
  const guest = await getGuest(session.user.email);

  return (
    <div className="px-4 sm:px-0">
      <p className="text-accent-400 uppercase tracking-[0.3em] text-xs sm:text-sm font-medium mb-2">
        Guest area
      </p>
      <h2 className="font-light text-3xl sm:text-4xl text-primary-50 mb-2">
        Update your <span className="italic text-accent-400">profile.</span>
      </h2>
      <div className="w-16 h-px bg-accent-500 mt-4 mb-6" />

      <p className="text-base sm:text-lg mb-8 text-primary-300 font-light max-w-xl leading-relaxed">
        Providing the following information will make your check-in process
        faster and smoother. See you soon!
      </p>

      <UpdateProfileForm guest={guest}>
        <SelectCountry
          name="nationality"
          id="nationality"
          className="px-4 sm:px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
          defaultCountry={guest.nationality}
        />
      </UpdateProfileForm>
    </div>
  );
}
