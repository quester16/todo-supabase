"use client";

import { useState } from "react";
import { LoginForm } from "../../components/authForms/login-form";
import { SignUpForm } from "../../components/authForms/signup-form";

export default function LoginPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="rounded border border-gray-200 bg-white p-6">
          <h1 className="text-lg font-semibold text-center text-gray-900">
            Todo App
          </h1>
          <p className="mt-1 text-center text-sm text-gray-600">
            Sign in or create an account
          </p>

          <div className="mt-6 flex gap-2 border-b border-gray-200">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={[
                "flex-1 py-2 text-sm",
                mode === "signin"
                  ? "border-b-2 border-gray-800 font-medium text-gray-900"
                  : "text-gray-500 hover:text-gray-700",
              ].join(" ")}
            >
              Sign In
            </button>

            <button
              type="button"
              onClick={() => setMode("signup")}
              className={[
                "flex-1 py-2 text-sm",
                mode === "signup"
                  ? "border-b-2 border-gray-800 font-medium text-gray-900"
                  : "text-gray-500 hover:text-gray-700",
              ].join(" ")}
            >
              Sign Up
            </button>
          </div>

          <div className="mt-4">
            {mode === "signin" ? <LoginForm /> : <SignUpForm />}
          </div>
        </div>
      </div>
    </div>
  );
}
