"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  DASHBOARD_NAV_ITEMS,
  isDashboardRouteActive,
} from "@/features/dashboard/lib/routes";

export function DashboardNav() {
  const pathname = usePathname();
  const workspaceItems = DASHBOARD_NAV_ITEMS.filter(
    ({ section }) => section === "workspace",
  );
  const settingsItems = DASHBOARD_NAV_ITEMS.filter(
    ({ section }) => section === "settings",
  );

  return (
    <>
      <SidebarGroup>
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarMenu>
          {workspaceItems.map(({ title, href, icon: Icon }) => {
            const isActive = isDashboardRouteActive(pathname, href);

            return (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  render={<Link href={href} />}
                  isActive={isActive}
                  tooltip={title}
                  aria-current={isActive ? "page" : undefined}
                  className="h-10 rounded-lg"
                >
                  <Icon aria-hidden="true" className="size-4" />
                  <span>{title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroup>

      <SidebarGroup className="mt-auto">
        <SidebarMenu>
          {settingsItems.map(({ title, href, icon: Icon }) => {
            const isActive = isDashboardRouteActive(pathname, href);

            return (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  render={<Link href={href} />}
                  isActive={isActive}
                  tooltip={title}
                  aria-current={isActive ? "page" : undefined}
                  className="h-10 rounded-lg"
                >
                  <Icon aria-hidden="true" className="size-4" />
                  <span>{title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroup>
    </>
  );
}