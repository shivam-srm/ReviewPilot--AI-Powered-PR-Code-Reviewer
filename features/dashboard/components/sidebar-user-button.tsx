"use client";

import { useSidebar } from "@/components/ui/sidebar";
import {
  UserMenu,
  type UserMenuUser,
} from "@/features/auth/components/user-menu";

type SidebarUserButtonProps = {
  user: UserMenuUser;
  plan?: string;
};

export function SidebarUserButton({
  user,
  plan,
}: SidebarUserButtonProps) {
  const { state, isMobile } = useSidebar();
  const isCollapsed = state === "collapsed" && !isMobile;

  return (
    <UserMenu
      user={user}
      plan={plan}
      variant={isCollapsed ? "compact" : "profile"}
      className={
        isCollapsed
          ? "mx-auto"
          : "w-full justify-start rounded-xl border-sidebar-border bg-sidebar-accent/30 hover:bg-sidebar-accent"
      }
    />
  );
}