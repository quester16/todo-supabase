"use client";

import { signIn } from "@/actions/auth";
import { useActionState, useTransition } from "react";
import { GoogleSignInButton } from "./google-button";

const initialState = { error: "" };

export function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const [state, formAction] = useActionState(signIn, initialState);

  const handleSignIn = (formData: FormData) => {
    startTransition(() => {
      formAction(formData);
    });
  };
  return (
    <form
      action={handleSignIn}
      className="rounded border border-gray-200 bg-white p-4 space-y-4"
    >
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="
            mt-1 block w-full rounded border border-gray-300
            px-3 py-2 text-sm text-black
            focus:outline-none focus:ring-2 focus:ring-gray-200
          "
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="
            mt-1 block w-full rounded border border-gray-300
            px-3 py-2 text-sm text-black
            focus:outline-none focus:ring-2 focus:ring-gray-200
          "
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
        Sign In
      </button>

      <GoogleSignInButton />
    </form>
  );
}
