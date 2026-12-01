"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SIGN_IN_PATH } from "../utils";

const DEFAULT_PLAN = "Free";

export type UserMenuUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};


export type UserMenuTriggerVariant = "compact" | "profile"

type UserMenuProps = {
  user: UserMenuUser;
  /** `compact` — avatar-only trigger; `profile` — avatar + name in the trigger. */
  variant?: UserMenuTriggerVariant;
  plan?: string;
  className?: string;
};

export function getDisplayName(user: UserMenuUser) {
  return user.name?.trim() || user.email?.split("@")[0] || "User";
}

export function getInitials(user: UserMenuUser) {
  const source = user.name?.trim() || user.email || "U";
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return source.slice(0, 2).toUpperCase();
}

function UserAvatar({
  user,
  size = "default",
}: {
  user: UserMenuUser;
  size?: "default" | "sm" | "lg";
}) {
  return (
    <Avatar size={size}>
      {user.image ? (
        <AvatarImage src={user.image} alt={getDisplayName(user)} />
      ) : null}
      <AvatarFallback>{getInitials(user)}</AvatarFallback>
    </Avatar>
  );
}


export function UserMenu({
  user,
  variant = "profile",
  plan = DEFAULT_PLAN,
  className,
}: UserMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);
  const displayName = getDisplayName(user);

  const handleSignOut = async () => {
    if (isSigningOut) return;

    setIsSigningOut(true);
    setSignOutError(null);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        setSignOutError(error.message || "Could not sign out. Please try again.");
        setIsSigningOut(false);
        return;
      }

      setOpen(false);
      router.replace(SIGN_IN_PATH);
      router.refresh();
    } catch (error) {
      setSignOutError(
        error instanceof Error
          ? error.message
          : "Could not sign out. Please try again.",
      );
      setIsSigningOut(false);
    }
  };

  return (
    <DropdownMenu
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) setSignOutError(null);
      }}
    >
      <DropdownMenuTrigger
        render={
          variant === "compact" ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={cn(
                "rounded-full ring-offset-background transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                className,
              )}
              aria-label="Open account menu"
            />
          ) : (
            <Button
              type="button"
              variant="ghost"
              className={cn(
                "h-11 max-w-64 gap-3 rounded-xl border border-transparent px-2.5 text-left hover:border-border hover:bg-muted/70 data-[popup-open]:border-border data-[popup-open]:bg-muted/70",
                className,
              )}
              aria-label="Open account menu"
            />
          )
        }
      >
        <UserAvatar
          user={user}
          size={variant === "compact" ? "default" : "sm"}
        />
        {variant === "profile" ? (
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium leading-5">
                {displayName}
              </span>
              {user.email ? (
                <span className="block truncate text-xs leading-4 text-muted-foreground">
                  {user.email}
                </span>
              ) : null}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "size-4 shrink-0 text-muted-foreground transition-transform",
                open && "rotate-180",
              )}
            />
          </span>
        ) : null}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-72 rounded-2xl border border-border/70 p-2 shadow-xl"
      >
        <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
          <UserAvatar user={user} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">
              {displayName}
            </p>
            {user.email ? (
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {user.email}
              </p>
            ) : null}
          </div>
          <Badge variant="secondary" className="shrink-0 rounded-full px-2.5">
            {plan}
          </Badge>
        </div>

        <DropdownMenuSeparator className="my-2" />

        {signOutError ? (
          <p
            role="alert"
            className="mb-2 rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive"
          >
            {signOutError}
          </p>
        ) : null}

        <DropdownMenuItem
          variant="destructive"
          disabled={isSigningOut}
          onClick={(event) => {
            event.preventDefault();
            void handleSignOut();
          }}
          className="min-h-10 cursor-pointer rounded-xl"
        >
          {isSigningOut ? (
            <Spinner className="size-4" />
          ) : (
            <LogOut aria-hidden="true" className="size-4" />
          )}
          {isSigningOut ? "Signing out..." : "Sign out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type UserMenuWithSessionProps = Omit<UserMenuProps, "user">;

export function UserMenuWithSession(props: UserMenuWithSessionProps) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending || !session?.user) {
    return null;
  }

  return <UserMenu user={session.user} {...props} />;
}