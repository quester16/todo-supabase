"use client";

import { clientCreate } from "@/lib/client";

export function GoogleSignInButton() {
  const onClick = async () => {
    const supabase = await clientCreate();

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) console.error(error.message);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-md text-black border-gray-800 border p-1 cursor-pointer hover:opacity-35"
    >
      Continue with Google
    </button>
  );
}
