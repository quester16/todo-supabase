import { NextRequest, NextResponse } from "next/server";
import { createClient } from "./lib/server";

export async function proxy(req: NextRequest) {
  const response = NextResponse.next({
    request: { headers: req.headers },
  });
  const pathname = req.nextUrl.pathname;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isPublicRoute =
    pathname.startsWith("/login") || pathname.startsWith("/auth/callback");

  if (!user && !isPublicRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (user && isPublicRoute) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images).*)"],
};
