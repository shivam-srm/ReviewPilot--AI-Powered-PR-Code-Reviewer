"use client";

import { GitBranch } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getSafeCallbackPath } from "@/features/auth/utils";
import { authClient } from "@/lib/auth-client";

type GitHubSignInFormProps = {
  callbackUrl?: string;
  disabled?: boolean;
};

export function GitHubSignInForm({
  callbackUrl,
  disabled = false,
}: GitHubSignInFormProps) {
  const [pending, setPending] = useState(false);

  async function signInWithGitHub() {
    if (pending || disabled) return;

    setPending(true);

    await authClient.signIn.social({
      provider: "github",
      callbackURL: getSafeCallbackPath(callbackUrl),
    });
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void signInWithGitHub();
      }}
      className="flex flex-col"
    >
      {callbackUrl ? (
        <input type="hidden" name="callbackUrl" value={callbackUrl} />
      ) : null}
      <Button
        type="submit"
        variant="default"
        size="lg"
        disabled={pending || disabled}
        className="mt-7 h-11 w-full justify-center gap-2 rounded-lg border border-[#F59E0B] bg-[#F59E0B] text-sm font-semibold text-[#18181B] hover:border-[#FBBF24] hover:bg-[#FBBF24] hover:text-[#18181B]"
      >
        {pending ? (
          <Spinner className="h-4 w-4 animate-spin" />
        ) : (
          <GitBranch className="h-4 w-4" />
        )}
        {pending ? "Signing in..." : "Login with GitHub"}
      </Button>
    </form>
  );
}