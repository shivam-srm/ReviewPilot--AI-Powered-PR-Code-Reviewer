import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { auth } from "@/lib/auth";
import {
  getSafeCallbackPath,
  SIGN_IN_PATH,
} from "./index";

export function redirectToSignIn(request: NextRequest, pathname: string) {
  const callbackUrl = getSafeCallbackPath(
    `${pathname}${request.nextUrl.search}`,
  );
  const signInUrl = new URL(SIGN_IN_PATH, request.url);

  signInUrl.searchParams.set("callbackUrl", callbackUrl);

  return NextResponse.redirect(signInUrl);
}

export function getPostAuthRedirectPath(request: NextRequest): string {
  const callbackUrl = request.nextUrl.searchParams.get("callbackUrl");
  return getSafeCallbackPath(callbackUrl);
}

export async function handleAuthProxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const session = await auth.api.getSession({
    headers: request.headers,
  });

    if (pathname === SIGN_IN_PATH) {
      if (session) {
        const redirectPath = getPostAuthRedirectPath(request);
        return NextResponse.redirect(new URL(redirectPath, request.url));
      }

      return NextResponse.next();
  }

    if (
      (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) &&
      !session
    ) {
      return redirectToSignIn(request, pathname);
    }

    return NextResponse.next();
}