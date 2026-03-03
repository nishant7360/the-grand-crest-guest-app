"use client";
import { useState } from "react";
import { updateProfile } from "../_lib/actions";
import SubmitButton from "../_components/SubmitButton";

function UpdateProfileForm({ children, guest }) {
  const [count, setCount] = useState();
  const { fullName, nationality, nationalID, countryFlag, email } = guest;

  return (
    <form
      className="bg-primary-900 border border-primary-800 py-8 sm:py-10 px-6 sm:px-12 text-base sm:text-lg flex gap-5 sm:gap-6 flex-col"
      action={updateProfile}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        <div className="space-y-2">
          <label className="text-primary-300 text-sm uppercase tracking-widest">
            Full name
          </label>
          <input
            disabled
            defaultValue={fullName}
            name="fullName"
            className="px-4 sm:px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
          />
        </div>

        <div className="space-y-2">
          <label className="text-primary-300 text-sm uppercase tracking-widest">
            Email address
          </label>
          <input
            disabled
            defaultValue={email}
            name="email"
            className="px-4 sm:px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label
            htmlFor="nationality"
            className="text-primary-300 text-sm uppercase tracking-widest"
          >
            Where are you from?
          </label>
          {countryFlag && (
            <img
              src={countryFlag}
              alt="Country flag"
              className="h-5 rounded-sm shadow-sm"
            />
          )}
        </div>
        {children}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="nationalID"
          className="text-primary-300 text-sm uppercase tracking-widest"
        >
          National ID number
        </label>
        <input
          name="nationalID"
          defaultValue={nationalID}
          className="px-4 sm:px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
      </div>

      <div className="flex justify-end items-center gap-4 pt-2 border-t border-primary-800">
        <SubmitButton pendingLabel="Updating...">Update profile</SubmitButton>
      </div>
    </form>
  );
}

export default UpdateProfileForm;
