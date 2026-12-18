import { UserMenuWithSession } from "@/features/auth/components/user-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-10 text-[#f4f7f6]">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="md:hidden" />
            <div>
              <p className="text-sm text-[#91a2a9]">ReviewPilot</p>
              <h1 className="mt-2 text-4xl font-semibold">Dashboard</h1>
            </div>
          </div>
          <UserMenuWithSession variant="compact" />
        </header>

        <section className="mt-10 rounded-2xl border border-white/[0.09] bg-[#080808] p-6">
          <h2 className="text-lg font-medium">Welcome to ReviewPilot</h2>
          <p className="mt-2 text-sm leading-6 text-[#96a5aa]">
            Your pull request reviews will appear here.
          </p>
        </section>
      </div>
    </main>
  );
}
