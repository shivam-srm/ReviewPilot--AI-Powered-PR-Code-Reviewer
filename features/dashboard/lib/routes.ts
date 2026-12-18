import {
  FolderSimpleIcon,
  GearSixIcon,
  GithubLogoIcon,
  GitPullRequestIcon,
  ShieldCheckIcon,
  SquaresFourIcon,
} from "@phosphor-icons/react";

export const DASHBOARD_ROUTES = {
  overview: "/dashboard",
  github: "/dashboard/github",
  pullRequests: "/dashboard/pull-requests",
  reviews: "/dashboard/reviews",
  repositories: "/dashboard/repositories",
  settings: "/dashboard/settings",
} as const;

export const DASHBOARD_NAV_ITEMS = [
  {
    title: "Dashboard",
    href: DASHBOARD_ROUTES.overview,
    icon: SquaresFourIcon,
    section: "workspace",
  },
  {
    title: "GitHub",
    href: DASHBOARD_ROUTES.github,
    icon: GithubLogoIcon,
    section: "workspace",
  },
  {
    title: "Pull Requests",
    href: DASHBOARD_ROUTES.pullRequests,
    icon: GitPullRequestIcon,
    section: "workspace",
  },
  {
    title: "Reviews",
    href: DASHBOARD_ROUTES.reviews,
    icon: ShieldCheckIcon,
    section: "workspace",
  },
  {
    title: "Repositories",
    href: DASHBOARD_ROUTES.repositories,
    icon: FolderSimpleIcon,
    section: "workspace",
  },
  {
    title: "Settings",
    href: DASHBOARD_ROUTES.settings,
    icon: GearSixIcon,
    section: "settings",
  },
] as const;

export type DashboardRoute =
  (typeof DASHBOARD_ROUTES)[keyof typeof DASHBOARD_ROUTES];

export function isDashboardRouteActive(
  pathname: string,
  route: DashboardRoute,
) {
  return pathname === route || pathname.startsWith(`${route}/`);
}