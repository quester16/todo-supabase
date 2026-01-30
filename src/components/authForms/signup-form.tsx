"use client";

import { signUp } from "@/actions/auth";
import { useActionState, useTransition } from "react";

export const initialState = { error: "", success: false };

export function SignUpForm() {
  const [isPending, startTransition] = useTransition();
  const [state, formAction] = useActionState(signUp, initialState);

  const handleSignUp = (formData: FormData) => {
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <form
      action={handleSignUp}
      className="rounded border border-gray-200 bg-white p-4 space-y-4"
    >
      <div>
        <label
          htmlFor="signup-email"
          className="block text-sm font-medium text-gray-700"
        >
          Email
        </label>
        <input
          id="signup-email"
          name="email"
          type="email"
          required
          className="mt-1 block w-full rounded-md border border-gray-300 text-black px-3 py-2"
        />
      </div>

      <div>
        <label
          htmlFor="signup-password"
          className="block text-sm font-medium text-gray-700"
        >
          Password (min 6 characters)
        </label>
        <input
          id="signup-password"
          name="password"
          type="password"
          required
          minLength={6}
          className="mt-1 block w-full rounded-md border border-gray-300  text-black px-3 py-2"
        />
      </div>

      {state?.error && (
        <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </div>
      )}

      {isPending && <span className="text-xs text-gray-500">Saving…</span>}

      <button
        type="submit"
        className="
          w-full rounded border border-gray-300 bg-gray-50
          px-4 py-2 text-sm text-gray-800
          hover:bg-gray-100
        "
      >
        Sign Up
      </button>

      {state.success && (
        <div className="p-1 font-semibold text-gray-800">
          Please confirm your email!
        </div>
      )}
    </form>
  );
}
