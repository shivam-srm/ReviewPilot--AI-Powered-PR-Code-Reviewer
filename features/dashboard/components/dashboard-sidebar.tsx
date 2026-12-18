"use client";

import Link from "next/link";
import Image from "next/image";

import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import type { UserMenuUser } from "@/features/auth/components/user-menu";
import { DashboardNav } from "@/features/dashboard/components/dashboard-nav";
import { SidebarUserButton } from "@/features/dashboard/components/sidebar-user-button";

type DashboardSidebarProps = {
  user: UserMenuUser;
  plan?: string;
};

export function DashboardSidebar({
  user,
  plan,
}: DashboardSidebarProps) {
  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-[#27272a] [--sidebar:#09090b] [--sidebar-foreground:#e4e4e7] [--sidebar-accent:#18181b] [--sidebar-accent-foreground:#fafafa] [--sidebar-border:#27272a] [&_[data-slot=sidebar-inner]]:text-[#e4e4e7]"
    >
      <SidebarHeader className="h-16 flex-row items-center justify-between px-4">
        <Link
          href="/dashboard"
          aria-label="ReviewPilot dashboard"
          className="flex min-w-0 items-center"
        >
          <span className="flex h-9 min-w-0 items-center group-data-[collapsible=icon]:hidden">
            <Image
              src="/reviewpilot-logo-dark.svg"
              alt=""
              width={340}
              height={88}
              className="h-9 w-auto max-w-none"
            />
          </span>
          <span className="relative hidden size-9 shrink-0 overflow-hidden group-data-[collapsible=icon]:block">
            <Image
              src="/reviewpilot-logo-dark.svg"
              alt=""
              width={340}
              height={88}
              className="h-9 w-auto max-w-none"
            />
          </span>
        </Link>
        <SidebarTrigger className="size-8 shrink-0 group-data-[collapsible=icon]:hidden" />
      </SidebarHeader>

      <SidebarContent className="flex-1 px-2">
        <DashboardNav />
      </SidebarContent>

      <SidebarFooter className="p-3">
        <SidebarUserButton user={user} plan={plan} />
      </SidebarFooter>
    </Sidebar>
  );
}
