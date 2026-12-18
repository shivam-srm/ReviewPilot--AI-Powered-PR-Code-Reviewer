"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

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
    <Sidebar collapsible="icon" className="border-r border-sidebar-border/70">
      <SidebarHeader className="h-16 flex-row items-center justify-between px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Sparkles aria-hidden="true" className="size-4" />
          </span>
          <span className="text-base font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
            ReviewPilot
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
