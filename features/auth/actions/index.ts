"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  DEFAULT_CALLBACK_URL,
  getSafeCallbackPath,
  SIGN_IN_PATH,
} from "../utils";

export async function signInWithGitHub(formData: FormData) {
  const requestedCallbackUrl = formData.get("callbackUrl");
  const redirectTo = getSafeCallbackPath(
    typeof requestedCallbackUrl === "string" ? requestedCallbackUrl : null,
  );

  const result = await auth.api.signInSocial({
    body: {
      provider: "github",
      callbackURL: redirectTo,
    },
    headers: await headers(),
  });

  if (!result.url) {
    throw new Error("GitHub sign-in did not return a redirect URL.");
  }

  redirect(result.url);
}


export async function getServerSideSession() {
  return await auth.api.getSession({
    headers: await headers(),
  });
}


export async function requireAuth(redirectTo: string = SIGN_IN_PATH) {
  const session = await getServerSideSession();
  if (!session) {
    redirect(redirectTo);
  }
  return session;
}


export async function requireUnauth(redirectTo: string = DEFAULT_CALLBACK_URL) {
  const session = await getServerSideSession();
  if (session) {
    redirect(redirectTo);
  }
}
