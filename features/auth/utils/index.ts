export const SIGN_IN_PATH = "/sign-in";
export const DEFAULT_CALLBACK_URL = "/dashboard";

export function getSafeCallbackPath(
  callbackUrl: string | null | undefined,
): string {
  if (
    callbackUrl?.startsWith("/") &&
    !callbackUrl.startsWith("//") &&
    !callbackUrl.includes("\\")
  ) {
    return callbackUrl;
  }

  return DEFAULT_CALLBACK_URL;
}